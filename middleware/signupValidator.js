const { body, validationResult } = require("express-validator");

const signupValidatorMiddleware = async (req, res, next) => {
  try {
    // Define validation rules
    await Promise.all([
      body("username").notEmpty().withMessage("Username is required").run(req),
      body("email").isEmail().withMessage("Enter a valid email").run(req),
      body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 chars long")
        .run(req),
    ]);

    // Check for errors
    const errors = validationResult(req);
              const messages = errors.array().map(err => err.msg);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: messages });
    }

    next(); // If valid, go to next controller
  } catch (err) {
          const messages = errors.array().map(err => err.msg);

    console.error("❌ Validation Middleware Error:", messages);
    res.status(500).json({ messages: "Server error during validation" });
  }
};

module.exports = signupValidatorMiddleware
