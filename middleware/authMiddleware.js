const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, "mySecretKey");

    // Find user and attach to request
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.user = user; // attach user to request
    next(); // go to next controller
  } catch (err) {
    console.error("❌ Auth Middleware Error:", err);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;