const { admin } = require("../firebaseAdmin");
const { httpError } = require("../middleware/errorMiddleware");

async function list(req, res) {
  const { pageToken } = req.query;
  const result = await admin.auth().listUsers(1000, pageToken || undefined);
  res.json({
    users: result.users.map((u) => ({
      uid: u.uid,
      email: u.email,
      displayName: u.displayName,
      disabled: u.disabled,
      role: (u.customClaims && u.customClaims.role) || null,
    })),
    nextPageToken: result.pageToken || null,
  });
}

async function create(req, res) {
  const { email, password, displayName, role } = req.body || {};
  if (!email || !password) throw httpError(400, "email and password required");
  const user = await admin.auth().createUser({ email, password, displayName });
  if (role) await admin.auth().setCustomUserClaims(user.uid, { role });
  const rec = await admin.auth().getUser(user.uid);
  res.status(201).json({
    uid: rec.uid,
    email: rec.email,
    displayName: rec.displayName,
    disabled: rec.disabled,
    role: (rec.customClaims && rec.customClaims.role) || null,
  });
}

async function setRole(req, res) {
  const { uid } = req.params;
  const { role } = req.body || {};
  if (!role) throw httpError(400, "role required");
  await admin.auth().setCustomUserClaims(uid, { role });
  const rec = await admin.auth().getUser(uid);
  res.json({
    uid: rec.uid,
    role: (rec.customClaims && rec.customClaims.role) || null,
  });
}

async function setDisabled(req, res) {
  const { uid } = req.params;
  const { disabled } = req.body || {};
  if (typeof disabled !== "boolean")
    throw httpError(400, "disabled boolean required");
  const rec = await admin.auth().updateUser(uid, { disabled });
  res.json({ uid: rec.uid, disabled: rec.disabled });
}

module.exports = { list, create, setRole, setDisabled };
