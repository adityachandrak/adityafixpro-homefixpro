const express = require("express");
const {
  getProviderJobs,
  acceptJob,
  updateJobStatus,
} = require("../controllers/providerController");
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/jobs", protect, authorizeRoles("provider"), getProviderJobs);
router.put("/jobs/:id/accept", protect, authorizeRoles("provider"), acceptJob);
router.put("/jobs/:id/status", protect, authorizeRoles("provider"), updateJobStatus);

module.exports = router;
