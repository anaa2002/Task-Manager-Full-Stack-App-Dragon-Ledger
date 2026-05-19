import User from "../Models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

function signJwt(userId) {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  return token;
}

function signJwtAndGenerateCookie(user, statusCode, res) {
  const token = signJwt(user._id);
  const cookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: Number(process.env.COOKIE_AGE) * 24 * 60 * 60 * 1000,
  };
  user.password = undefined;
  res.cookie("token", token, cookieOptions);
  res.status(statusCode).json({ status: "success", data: { user } });
}

export const signup = asyncHandler(async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  if (!username?.trim() || !email?.trim() || !password || !confirmPassword)
    throw new ApiError("All fields are required.", 400);
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new ApiError("User already exists.", 400);
  const user = await User.create({
    username,
    email,
    password,
    confirmPassword,
  });

  signJwtAndGenerateCookie(user, 201, res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email?.trim() || !password)
    throw new ApiError("All fields are required.", 400);
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.correctPassword(password)))
    throw new ApiError("Incorrect credentials.", 400);
  signJwtAndGenerateCookie(user, 200, res);
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  return res.status(200).json({
    status: "success",
    message: "Logged out successfully.",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) throw new ApiError("Unauthorized.", 401);
  user.confirmPassword = undefined;
  return res.status(200).json({ status: "success", data: { user } });
});
