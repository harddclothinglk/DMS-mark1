const { admin } = require("../firebaseAdmin");

// Already have verifyFirebaseToken, keep it. If not, paste this:
async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ error: "No token" });
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded; // includes custom claims like role
    next();
  } catch (e) {
    console.error("verifyFirebaseToken", e);
    res.status(401).json({ error: "Invalid token" });
  }
}

// Require one of roles
function requireRole(...roles) {
  return (req, res, next) => {
    const role = req.user?.role || req.user?.claims?.role || req.user?.role; // safety
    if (!role || !roles.includes(role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

module.exports = { verifyFirebaseToken, requireRole };
