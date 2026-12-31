export const notFound = (req, res) => {
  res.status(404).json({ msg: `Route ${req.method} ${req.originalUrl} not found` });
};

// "errors" has one message for each wrong field, the React form shows them
export const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    const errors = {};
    for (const [field, e] of Object.entries(err.errors)) {
      errors[field] = e.name === "CastError" ? `Invalid value for ${field}` : e.message;
    }
    return res.status(400).json({ msg: "Some details need a correction", errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ msg: `Invalid value for ${err.path}` });
  }
  if (err.code === 11000) {
    const msg = "This roll number is already in the register";
    return res.status(409).json({ msg, errors: { rollNo: msg } });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ msg: "Body must be valid JSON" });
  }
  console.log(err);
  res.status(500).json({ msg: "Something went wrong on the server" });
};
