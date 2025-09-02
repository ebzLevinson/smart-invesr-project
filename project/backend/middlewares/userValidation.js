const { check, validationResult } = require("express-validator");
exports.validateUser = [
  check("firstName")
    .trim()
    .escape()
    .notEmpty()
    .withMessage("שדה firstName הוא חובה")
    .isLength({ min: 2 })
    .withMessage("השם חייב להכיל לפחות 2 תווים"),
  check("lastName")
    .trim()
    .escape()
    .notEmpty()
    .withMessage("שדה lastName הוא חובה"),
  check("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("כתובת האימייל אינה חוקית"),
  check("maritalStatus")
    .optional()
    .isIn(["single", "married", "divorced"])
    .withMessage("סטטוס משפחתי לא חוקי"),
  check("children")
    .optional()
    .isInt({ min: 0 })
    .withMessage("השדה children חייב להיות מספר שלם חיובי או 0"),
  check("city").optional().trim().escape(),
];
exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
