const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, "secret123", {
    expiresIn: "1d",
  });
};

module.exports = generateToken;