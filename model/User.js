const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const joi = require("joi");
const PasswordComplexity = require("joi-password-complexity");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      maxlength: 50,
      minlength: 3,
      required: [true, "Please provide name"],
    },
    email: {
      type: String,
      required: [true, "Please provide Email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Please provide password"],
      minlength: 6,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});
userSchema.methods.comparePassword = async function (candidatePassword) {
  const isMatch = await bcrypt.compare(candidatePassword, this.password);
  return isMatch;
};
userSchema.methods.createJwt = function () {
  const token = jwt.sign(
    { userName: this.name, id: this._id, isAdmin: this.isAdmin },
    process.env.SECRET_KEY,
    {
      expiresIn: process.env.JWT_LIFETIME,
    }
  );
  return token;
};
function validateRegister(obj) {
  const schema = joi.object({
    name: joi.string().min(3).max(50).trim().required().label("name"),
    email: joi.string().email().trim().required().label("email"),
    password: PasswordComplexity().required().label("password"),
  });
  return schema.validate(obj, { abortEarly: false });
}
function validateLogin(obj) {
  const schema = joi.object({
    email: joi.string().email().trim().required().label("email"),
    password: joi.string().min(8).trim().required().label("password"),
  });
  return schema.validate(obj, { abortEarly: false });
}
const User = mongoose.model("User", userSchema);
module.exports = { User, validateLogin, validateRegister };
