// server/src/firebaseAdmin.js
const admin = require("firebase-admin");
const path = require("path");

if (!admin.apps.length) {
  // Prefer GOOGLE_APPLICATION_CREDENTIALS if set; otherwise fall back to serviceAccount.json
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    admin.initializeApp(); // ADC will read the file from the env var path
  } else {
    // serviceAccount.json must be in server/ (same level as package.json)
    const serviceAccount = require(path.join(
      __dirname,
      "..",
      "serviceAccount.json"
    ));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      // optional but nice if you use Storage:
      projectId: process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id,
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET, // e.g. your-project.appspot.com
    });
  }
}

const db = admin.firestore();
const storage = admin.storage();
const FieldValue = admin.firestore.FieldValue;

module.exports = { admin, db, storage, FieldValue };
