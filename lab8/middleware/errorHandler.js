export const notFound = (req, res) => {
  res.status(404).json({ msg: `Route ${req.method} ${req.path} not found` });
};

// express knows this is an error handler because it has 4 parameters
export const errorHandler = (err, req, res, next) => {
  // schema rule failed (missing name, age below 16, ...)
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) =>
      e.name === "CastError" ? `Invalid value for ${e.path}` : e.message
    );
    return res.status(400).json({ msg: errors.join(", ") });
  }
  // id is not a valid MongoDB ObjectId, or a wrong type like age: "abc"
  if (err.name === "CastError") {
    return res.status(400).json({ msg: `Invalid value for ${err.path}` });
  }
  // unique index error
  if (err.code === 11000) {
    return res.status(409).json({ msg: "This rollNo already exists" });
  }
  // body is not valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ msg: "Body must be valid JSON" });
  }
  console.log(err);
  res.status(500).json({ msg: "Internal server error" });
};
