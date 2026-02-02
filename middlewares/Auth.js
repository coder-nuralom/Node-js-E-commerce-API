import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.header("Authentication");
    if (!token) {
      return res.status(401).json({
        message: "Login First",
        success: false,
      });
    }
    const decoded = jwt.verify(token, process.env.JWT);
    const id = decoded.user_id;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found.",
        success: false,
      });
    }
    req.user = user;
    next();
  } catch (error) {
    console.error("Invalid or Expired Token.", error.message);
    return res.status(401).json({
      message: "Invalid or Expired Token.!",
      success: false,
    });
  }
};
