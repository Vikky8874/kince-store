import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Verify JWT access token from Authorization header or httpOnly cookie.
 */
export const verifyToken = async (req, res, next) => {
  try {
    const bearer = req.headers.authorization?.split(" ")[1];
    const cookieToken = req.cookies?.accessToken;
    const token = bearer || cookieToken;

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role || "customer";
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

/**
 * Require admin role. Must be used after verifyToken.
 */
export const requireAdmin = async (req, res, next) => {
  try {
    if (req.userRole === "admin") {
      return next();
    }
    const user = await User.findById(req.userId).select("role");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin access required" });
    }
    req.userRole = "admin";
    next();
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
