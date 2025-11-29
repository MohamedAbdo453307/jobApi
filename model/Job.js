const mongoose = require("mongoose");
const joi=require("joi");
const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      maxlength: 50,
      required: [true, "Please provide company name"],
    },
    position: {
      type: String,
      maxlength: 100,
      required: [true, "Please provide position"],
    },
    status: {
      type: String,
      enum: ["interview", "declined", "pending"],
      default: "pending",
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: [true, "Please provide user"],
    },
  },
  { timestamps: true }
);
function validateCreateJob(obj) {
  const schema = joi.object({
    company: joi.string().max(50).trim().required(),
    position: joi.string().max(100).trim().required(),
    status: joi.valid("interview", "declined", "pending"),
    
  });
  return schema.validate(obj, { abortEarly: false });
}
function validateUpdateJob(obj) {
  const schema = joi.object({
    company: joi.string().max(50).trim(),
    position: joi.string().max(100).trim(),
    status: joi.valid("interview", "declined", "pending"),
   
  });
  return schema.validate(obj, { abortEarly: false });
}
const Job = mongoose.model("Job", jobSchema);
module.exports = { Job, validateCreateJob,validateUpdateJob };
