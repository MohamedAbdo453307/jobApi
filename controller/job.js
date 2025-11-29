const { Job, validateCreateJob, validateUpdateJob } = require("../model/Job");
const mongoose = require("mongoose");
const { StatusCodes } = require("http-status-codes");
const asyncHandler = require("express-async-handler");
// ctreate job
const createJob = asyncHandler(async (req, res) => {
  const { error } = validateCreateJob(req.body);
  if (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: error.details.map((e) => e.message.replace(/"/g, "")) });
  }
  let newJob = await Job.create({ ...req.body,createdBy:req.user.userId });
  newJob = await newJob.populate("createdBy", ["name", "-_id"]);
  res.status(StatusCodes.CREATED).json({ newJob });
});

// get all job
const getAllJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find()
    .sort("createdAt")
    .populate("createdBy", ["name", "-_id"]);

  res.status(StatusCodes.OK).json({ jobs, count: jobs.length });
});
// get job by id
const getJob = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id))
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "id format is not correct" });
  const job = await Job.findById(id).populate("createdBy", ["name", "-_id"]);
  if (!job)
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: `No job with id ${id}` });
  res.status(StatusCodes.OK).json({ job });
});
// delete job
const deleteJob = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id))
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "id format is not correct" });
  const job = await Job.findById(id);
  if (!job)
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: `No job with id ${id}` });
  const deleteJob = await Job.findByIdAndDelete(id).populate("createdBy", [
    "name",
    "-_id",
  ]);
  res.status(StatusCodes.OK).json({msg:"The job is deleted ...", deleteJob });
});
// update job
const updateJob = asyncHandler(async (req, res) => {
  const { error } = validateUpdateJob(req.body);
  if (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: error.details.map((e) => e.message.replace(/"/g, "")) });
  }
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id))
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "id format is not correct" });
  const updateJob = await Job.findByIdAndUpdate(
    id,
    { ...req.body },
    { new: true }
  ).populate("createdBy", ["name", "-_id"]);
  if (!updateJob)
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: `No job with id ${id}` });
  res.status(StatusCodes.OK).json({ updateJob });
});
module.exports = { createJob, getAllJobs, getJob, deleteJob, updateJob };
