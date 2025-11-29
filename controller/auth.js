const { User, validateLogin, validateRegister } = require("../model/User");
const { StatusCodes } = require("http-status-codes");
const asyncHandler = require("express-async-handler");
const { createError } = require("../middleware/Error");
const register = asyncHandler(async (req, res) => {
  const { error } = validateRegister(req.body);
  if (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: error.details.map((e) => e.message.replace(/"/g, "")) });
  }
  const { email } = req.body;
  var user = await User.findOne({ email });
  if (user) {
    throw createError("The user already exists",StatusCodes.CONFLICT)
  }

  const newUser = await User.create({ ...req.body });
  const token = await newUser.createJwt();
  var { ...user } = newUser.toObject();
  return res.status(StatusCodes.CREATED).json({ ...user, token });
});
const login = asyncHandler(async (req, res) => {
  const { error } = validateLogin(req.body);
  if (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: error.details.map((e) => e.message.replace(/"/g, "")) });
  }
  const { email, password } = req.body;
  const user = await User.findOne({ email: email });
  if (user) {
    const isPasswordCorrect = await user.comparePassword(password);
    if (isPasswordCorrect) {
      const token = await user.createJwt();
      const { password, ...userData } = user.toObject();
      return res.status(StatusCodes.OK).json({ ...userData, token });
    } else {
      throw createError("Incorrect password or email",StatusCodes.UNAUTHORIZED)
    }
  } else {
    throw createError("User not found",StatusCodes.NOT_FOUND)
  }
});
module.exports = { register, login };
