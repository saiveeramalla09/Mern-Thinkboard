import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protectRoute = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.userId).select("_id");

    if (!user) {
      return res.status(401).json({
        message: "User no longer exists"
      });
    }

    req.user = {
      userId: user._id.toString()
    };

    next();
  } catch (error) {

    console.log("JWT verification error:", error.message);
    return res.status(401).json({
      message: "Invalid or expired token"
    });


  }
};