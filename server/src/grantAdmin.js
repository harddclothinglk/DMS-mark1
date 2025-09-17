// server/src/grantAdmin.js
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const { admin } = require("./firebaseAdmin");

(async () => {
  const uid = (process.env.ADMIN_UID || "").trim();
  if (!uid) throw new Error("Set ADMIN_UID in .env");

  await admin.auth().setCustomUserClaims(uid, { role: "admin" });
  console.log("Granted admin to:", uid);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
