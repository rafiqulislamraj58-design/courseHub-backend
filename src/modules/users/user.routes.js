import express from "express";

import {
  register,
  login,
  getMe,
  logout,
  getUsers,
  updateRole,
} from "./user.controller.js";

import { updateStatus } from "./user.controller.js";
import { updateStatusValidation } from "./user.validation.js";

import {
  registerValidation,
  loginValidation,
  updateRoleValidation,
} from "./user.validation.js";

import validate from "../../middlewares/validate.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = express.Router();

router.post("/register", registerValidation, validate, register);

router.post("/login", loginValidation, validate, login);

router.get("/me", authenticate, getMe);

router.post("/logout", logout);

router.get("/", authenticate, authorize("admin"), getUsers);

router.patch(
  "/:id/role",
  authenticate,
  authorize("admin"),
  updateRoleValidation,
  validate,
  updateRole
);
router.patch(
  "/:id/status",
  authenticate,
  authorize("admin"),
  updateStatusValidation,
  validate,
  updateStatus
);

export default router;