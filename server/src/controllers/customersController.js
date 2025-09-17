const { db } = require("../firebaseAdmin");
const { customerCreate, customerPatch } = require("../validators/customers");
const { httpError } = require("../middleware/errorMiddleware");

async function list(_req, res) {
  const snap = await db
    .collection("customers")
    .orderBy("createdAt", "desc")
    .get();
  res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
}

async function getById(req, res) {
  const doc = await db.collection("customers").doc(req.params.id).get();
  if (!doc.exists) throw httpError(404, "Customer not found");
  res.json({ id: doc.id, ...doc.data() });
}

async function create(req, res) {
  const { value, error } = customerCreate.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw httpError(400, error.message);
  const now = Date.now();
  const ref = await db
    .collection("customers")
    .add({ ...value, createdAt: now, updatedAt: now });
  const data = (await ref.get()).data();
  res.status(201).json({ id: ref.id, ...data });
}

async function update(req, res) {
  const { value, error } = customerPatch.validate(req.body, {
    abortEarly: false,
  });
  if (error) throw httpError(400, error.message);
  const ref = db.collection("customers").doc(req.params.id);
  const doc = await ref.get();
  if (!doc.exists) throw httpError(404, "Customer not found");
  await ref.update({ ...value, updatedAt: Date.now() });
  const data = (await ref.get()).data();
  res.json({ id: ref.id, ...data });
}

async function remove(req, res) {
  const ref = db.collection("customers").doc(req.params.id);
  const doc = await ref.get();
  if (!doc.exists) throw httpError(404, "Customer not found");
  await ref.delete();
  res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
