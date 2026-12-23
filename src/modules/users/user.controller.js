import asyncHandler from "../../utils/asyncHandler.js";
import registerUser from "./user.service.js";
import { loginUser } from "./user.service.js";

import { updateUserRole } from "./user.service.js";
import { updateUserStatus } from "./user.service.js";
export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: user,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const result = await loginUser(email, password);

  res.cookie("token", result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: result.user,
    },
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        avatar: req.user.avatar,
        isEmailVerified: req.user.isEmailVerified,
      },
    },
  });
});
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
    data: null,
  });
});
import { getAllUsers } from "./user.service.js";

export const getUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsers();

  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: {
      users,
    },
  });
});

export const updateRole = asyncHandler(async (req, res) => {
  const user = await updateUserRole(req.params.id, req.body.role);

  res.status(200).json({
    success: true,
    message: "User role updated successfully",
    data: {
      user,
    },
  });
});


export const updateStatus = asyncHandler(async (req, res) => {
  const user = await updateUserStatus(
    req.params.id,
    req.body.isBlocked
  );

  res.status(200).json({
    success: true,
    message: user.isBlocked
      ? "User blocked successfully"
      : "User unblocked successfully",
    data: {
      user,
    },
  });
});