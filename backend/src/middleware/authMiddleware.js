import User from "../Models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

export const authMiddleware = asyncHandler(async (req, res, next) => {
  // goal: req.user = user
  const token = req.cookies?.token;
  if (!token) throw new ApiError("Unauthorized.", 401);
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id);
  if (!user)
    throw new ApiError("User with that token doesn't exist anymore.", 401);

  if (user.passwordCreatedAfter(decoded.iat))
    throw new ApiError("Password was changed recently.", 401);
  req.user = user;
  next();
});
