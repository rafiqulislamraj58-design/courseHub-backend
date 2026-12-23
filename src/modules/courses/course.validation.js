import { body, param } from "express-validator";

export const createCourseValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Course title is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Course description is required")
    .isLength({ min: 20 })
    .withMessage("Description must be at least 20 characters"),

  body("price")
    .notEmpty()
    .withMessage("Course price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),

  body("category")
    .trim()
    .notEmpty()
    .withMessage("Course category is required"),

  body("level")
    .optional()
    .isIn(["beginner", "intermediate", "advanced"])
    .withMessage("Invalid course level"),

  body("duration")
    .notEmpty()
    .withMessage("Course duration is required")
    .isInt({ min: 1 })
    .withMessage("Duration must be at least 1"),

  body("thumbnail")
    .optional()
    .isURL()
    .withMessage("Thumbnail must be a valid URL"),
];

export const courseIdValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid course ID"),
];
export const updateCourseValidation = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters"),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 20 })
    .withMessage("Description must be at least 20 characters"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),

  body("category")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category cannot be empty"),

  body("level")
    .optional()
    .isIn(["beginner", "intermediate", "advanced"])
    .withMessage("Invalid course level"),

  body("duration")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Duration must be at least 1"),

  body("thumbnail")
    .optional()
    .isURL()
    .withMessage("Thumbnail must be a valid URL"),
];
export const updateCourseStatusValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid course ID"),

  body("status")
    .isIn(["published", "rejected"])
    .withMessage("Status must be published or rejected"),

  body("rejectionReason")
    .if(body("status").equals("rejected"))
    .trim()
    .notEmpty()
    .withMessage("Rejection reason is required"),
];