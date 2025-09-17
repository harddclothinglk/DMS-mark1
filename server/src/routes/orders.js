const express = require("express");
const ctrl = require("../controllers/ordersController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", requireRole("admin", "staff"), ctrl.list);
router.get("/:id", requireRole("admin", "staff"), ctrl.getById);
router.post("/", requireRole("admin", "staff"), ctrl.create);
router.patch("/:id/status", requireRole("admin", "staff"), ctrl.updateStatus);

module.exports = router;
