import express from "express";
import { login, register } from "../controllers/user.controller.js";

const router = express.Router();

// @api method:- post
// @api endPoint:- api/user/register
router.post("/register", register);

//@api method:- post
// @api endPoint:- api/user/login
router.post("/login", login);

export default router;
