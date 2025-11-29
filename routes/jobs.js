const express = require("express");
const router = express.Router();
const {
  createJob,
  deleteJob,
  getAllJobs,
  updateJob,
  getJob,
} = require("../controller/job");
const { verifyToken, isAdmin } = require("../middleware/verify_token");

router.route("/").post(verifyToken,isAdmin,createJob).get(verifyToken,getAllJobs);

router.route("/:id").get(verifyToken,getJob).delete(verifyToken,isAdmin,deleteJob).patch(verifyToken,isAdmin,updateJob);

module.exports = router;
