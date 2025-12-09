import { ZodError } from "zod";


const validate = (schema) => (req, res, next) => {
  try {
    console.log("Validating request body");
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    if (err instanceof ZodError && Array.isArray(err.errors)) {
      const formattedErrors = err.errors.map((e) => ({
        field: e.path[0] || "unknown",
        message: e.message || "Invalid value",
      }));

      return res.status(400).json({
        success: false,
        errors: formattedErrors,
      });
    }

    console.error(err.message);
    // Other errors (unexpected ones)
    return res.status(500).json({
      success: false,
      error: err || "Something went wrong",
    });
  }
};

export default validate;
