import express from "express";

import {
  create,
  update,
  remove,
  getAll,
  getSingle,
  getMine,
  getAdminCourses,
  updateStatus,
} from "./course.controller.js";

import {
  createCourseValidation,
  updateCourseValidation,
  courseIdValidation,
  updateCourseStatusValidation,
} from "./course.validation.js";

import validate from "../../middlewares/validate.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = express.Router();

router.get("/", getAll);

router.get("/admin", authenticate, authorize("admin"), getAdminCourses);

router.get("/my-courses", authenticate, authorize("instructor"), getMine);

router.get("/:id", courseIdValidation, validate, getSingle);

router.post(
  "/",
  authenticate,
  authorize("instructor"),
  createCourseValidation,
  validate,
  create
);

router.patch(
  "/:id",
  authenticate,
  authorize("instructor"),
  courseIdValidation,
  updateCourseValidation,
  validate,
  update
);

router.delete(
  "/:id",
  authenticate,
  authorize("instructor"),
  courseIdValidation,
  validate,
  remove
);

router.patch(
  "/:id/status",
  authenticate,
  authorize("admin"),
  updateCourseStatusValidation,
  validate,
  updateStatus
);

export default router;