const express = require("express");
const ctrl = require("../controllers/customersController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", ctrl.list);
router.get("/:id", ctrl.getById);
router.post("/", requireRole("admin", "staff"), ctrl.create);
router.patch("/:id", requireRole("admin", "staff"), ctrl.update);
router.delete("/:id", requireRole("admin"), ctrl.remove);

module.exports = router;
