import { body, param } from "express-validator";

export const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),
];
export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];
export const updateRoleValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID"),

  body("role")
    .isIn(["student", "instructor"])
    .withMessage("Role must be student or instructor"),
];
export const updateStatusValidation = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID"),

  body("isBlocked")
    .isBoolean()
    .withMessage("isBlocked must be true or false"),
];