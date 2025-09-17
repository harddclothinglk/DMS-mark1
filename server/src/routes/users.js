const express = require("express");
const ctrl = require("../controllers/usersController");
const { requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", requireRole("admin"), ctrl.list);
router.post("/", requireRole("admin"), ctrl.create);
router.post("/:uid/role", requireRole("admin"), ctrl.setRole);
router.post("/:uid/disabled", requireRole("admin"), ctrl.setDisabled);

module.exports = router;
