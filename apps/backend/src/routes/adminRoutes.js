const express = require("express");
const {
  getDashboard,
  getTableSummary,
  getProviders,
} = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", protect, authorizeRoles("admin"), getDashboard);
router.get("/table-summary", protect, authorizeRoles("admin"), getTableSummary);
router.get("/providers", protect, authorizeRoles("admin"), getProviders);

module.exports = router;
