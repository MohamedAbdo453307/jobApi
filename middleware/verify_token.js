const jwt = require("jsonwebtoken");
const { StatusCodes } = require("http-status-codes");
const { createError } = require("./Error");
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
   return next(createError("Authentication invalid",StatusCodes.UNAUTHORIZED))
  
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = {
      name: decoded.userName,
      userId: decoded.id,
      isAdmin: decoded.isAdmin,
    };
    next();
  } catch (error) {
  return next(createError("Invalid Token",StatusCodes.UNAUTHORIZED))
  }
};

function isAdmin(req, res, next) {

    if (req.user?.isAdmin) next();
    else {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ msg: "you are not allowed ,only admin allowed .. " });
    }
  }

module.exports = { isAdmin, verifyToken };
