const jwt = require("jsonwebtoken");

module.exports = function (requiredRole) {
  return function (req, res, next) {
    try {
      const token = req.header("Authorization")?.replace("Bearer ", "");
      if (!token) return res.status(401).send("No token provided.");

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      // If requiredRole passed, check role
      if (requiredRole && decoded.role !== requiredRole) {
        return res.status(403).send("Access denied. Insufficient permissions.");
      }

      next();
    } catch (err) {
      res.status(400).send("Invalid token.");
    }
  };
};
