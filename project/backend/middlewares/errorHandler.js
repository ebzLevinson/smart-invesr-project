function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(500).send({
    message: "אירעה שגיאה בשרת",
    error: err.message,
  });
}
module.exports = errorHandler;
