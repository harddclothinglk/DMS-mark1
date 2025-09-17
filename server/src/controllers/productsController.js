const { db } = require("../firebaseAdmin");
const { productCreate, productUpdate } = require("../validators/products");
const { httpError } = require("../middleware/errorMiddleware");

async function list(req, res) {
  const q = db.collection("products").orderBy("createdAt", "desc");
  const snap = await q.get();
  res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
}

async function getById(req, res) {
  const doc = await db.collection("products").doc(req.params.id).get();
  if (!doc.exists) throw httpError(404, "Product not found");
  res.json({ id: doc.id, ...doc.data() });
}

async function create(req, res) {
  const { value, error } = productCreate.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw httpError(400, error.message);

  const now = Date.now();
  const payload = { ...value, createdAt: now, updatedAt: now };
  const ref = await db.collection("products").add(payload);
  const data = (await ref.get()).data();
  res.status(201).json({ id: ref.id, ...data });
}

async function update(req, res) {
  const { value, error } = productUpdate.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw httpError(400, error.message);

  const ref = db.collection("products").doc(req.params.id);
  const doc = await ref.get();
  if (!doc.exists) throw httpError(404, "Product not found");

  const payload = { ...value, updatedAt: Date.now() };
  await ref.update(payload);
  const updated = (await ref.get()).data();
  res.json({ id: ref.id, ...updated });
}

async function remove(req, res) {
  const ref = db.collection("products").doc(req.params.id);
  const doc = await ref.get();
  if (!doc.exists) throw httpError(404, "Product not found");
  await ref.delete();
  res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
