import asyncHandler from "../../utils/asyncHandler.js";

import {
  createCourse,
  updateCourse,
  deleteCourse,
  getAllCourses,
  getCourseById,
  getMyCourses,
  getCoursesForAdmin,
  updateCourseStatus,
} from "./course.service.js";

export const create = asyncHandler(async (req, res) => {
  const course = await createCourse(req.body, req.user._id);

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: { course },
  });
});

export const update = asyncHandler(async (req, res) => {
  const course = await updateCourse(
    req.params.id,
    req.user._id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Course updated successfully",
    data: { course },
  });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteCourse(req.params.id, req.user._id);

  res.status(200).json({
    success: true,
    message: "Course deleted successfully",
    data: null,
  });
});

export const getAll = asyncHandler(async (req, res) => {
  const result = await getAllCourses(req.query);

  res.status(200).json({
    success: true,
    message: "Courses fetched successfully",
    data: result,
  });
});

export const getSingle = asyncHandler(async (req, res) => {
  const course = await getCourseById(req.params.id);

  res.status(200).json({
    success: true,
    message: "Course details fetched successfully",
    data: { course },
  });
});

export const getMine = asyncHandler(async (req, res) => {
  const result = await getMyCourses(req.user._id, req.query);

  res.status(200).json({
    success: true,
    message: "Your courses fetched successfully",
    data: result,
  });
});
export const getAdminCourses = asyncHandler(async (req, res) => {
  const result = await getCoursesForAdmin(req.query);

  res.status(200).json({
    success: true,
    message: "Admin courses fetched successfully",
    data: result,
  });
});

export const updateStatus = asyncHandler(async (req, res) => {
  const { status, rejectionReason } = req.body;

  const course = await updateCourseStatus(
    req.params.id,
    status,
    rejectionReason
  );

  res.status(200).json({
    success: true,
    message: `Course ${status} successfully`,
    data: { course },
  });
});