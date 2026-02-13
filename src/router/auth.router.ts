import express from "express";
import { getUserInfo, login, register } from "../controller/auth.controller.js";
import { userMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", userMiddleware, getUserInfo)

export default router;