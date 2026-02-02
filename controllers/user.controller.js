import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// user Register
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "All fields are required.!",
      success: false,
    });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      message: "User already exits with this email. Use another email.!",
      success: false,
    });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });
    return res.status(201).json({
      message: "user registered successfully..!",
      success: true,
      Registered_user: user,
    });
  } catch (error) {
    console.error("something went wrong:", error.message);
    if (error.code === 11000) {
      return res.status(400).json({
        message: "this email already used. Try with another email.!",
        success: false,
      });
    }
    return res.status(500).json({
      message: "Something went wrong. Failed to register.",
      success: false,
      error: error.message,
    });
  }
};

// user login

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "All fields are required!",
      success: false,
    });
  }
  try {
    let existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({
        message: "User does not exist",
        success: false,
      });
    }

    const validPassword = await bcrypt.compare(password, existingUser.password);
    if (!validPassword) {
      return res.status(400).json({
        message: "Invalid Password",
        success: false,
      });
    }

    const token = jwt.sign({ user_id: existingUser._id }, process.env.JWT, {
      expiresIn: "1y",
    });

    return res.status(200).json({
      message: `Welcome ${existingUser.name}`,
      success: true,
      token,
    });
  } catch (error) {
    console.error("something went wrong:", error.message);
    return res.status(500).json({
      message: "Something went wrong! Failed to login.",
      success: false,
    });
  }
};
