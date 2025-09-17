const { db, admin } = require("../firebaseAdmin");
const { orderCreate } = require("../validators/orders");
const { httpError } = require("../middleware/errorMiddleware");

async function list(_req, res) {
  const snap = await db.collection("orders").orderBy("createdAt", "desc").get();
  res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
}

async function getById(req, res) {
  const doc = await db.collection("orders").doc(req.params.id).get();
  if (!doc.exists) throw httpError(404, "Order not found");
  res.json({ id: doc.id, ...doc.data() });
}

async function create(req, res) {
  const { value, error } = orderCreate.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw httpError(400, error.message);

  const { customerId, items, shipping, discount, currency, status } = value;
  const now = Date.now();

  // Transaction: verify products & stock, compute totals, decrement stock, create order
  const result = await db.runTransaction(async (tx) => {
    // Load all product docs
    const productRefs = items.map((i) =>
      db.collection("products").doc(i.productId)
    );
    const productDocs = await Promise.all(
      productRefs.map((ref) => tx.get(ref))
    );

    // Compose line items with locked price and validate stock
    let subtotal = 0;
    const lineItems = items.map((it, idx) => {
      const doc = productDocs[idx];
      if (!doc.exists)
        throw httpError(400, `Product not found: ${it.productId}`);
      const pdata = doc.data();
      if (pdata.active === false)
        throw httpError(400, `Product inactive: ${pdata.name}`);
      const price = Number(pdata.price || 0);
      const stock = Number(pdata.stock || 0);
      if (stock < it.qty)
        throw httpError(400, `Not enough stock for ${pdata.name}`);
      subtotal += price * it.qty;

      // decrement stock
      tx.update(productRefs[idx], {
        stock: admin.firestore.FieldValue.increment(-it.qty),
        updatedAt: now,
      });

      return {
        productId: it.productId,
        variantId: it.variantId || null,
        qty: it.qty,
        price, // lock unit price at time of order
      };
    });

    const total = Math.max(0, subtotal + (shipping || 0) - (discount || 0));

    const orderPayload = {
      customerId,
      items: lineItems,
      subtotal,
      shipping: shipping || 0,
      discount: discount || 0,
      total,
      currency: currency || "LKR",
      status: status || "pending",
      createdAt: now,
      updatedAt: now,
      createdBy: req.user.uid,
    };

    const orderRef = db.collection("orders").doc();
    tx.set(orderRef, orderPayload);

    return { id: orderRef.id, ...orderPayload };
  });

  res.status(201).json(result);
}

async function updateStatus(req, res) {
  const { status } = req.body || {};
  if (
    !["pending", "paid", "shipped", "delivered", "cancelled"].includes(status)
  ) {
    throw httpError(400, "Invalid status");
  }
  const ref = db.collection("orders").doc(req.params.id);
  const doc = await ref.get();
  if (!doc.exists) throw httpError(404, "Order not found");
  await ref.update({ status, updatedAt: Date.now() });
  const data = (await ref.get()).data();
  res.json({ id: ref.id, ...data });
}

module.exports = { list, getById, create, updateStatus };
