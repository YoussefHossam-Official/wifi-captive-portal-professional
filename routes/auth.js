import express from "express";
import { login, generateCard } from "../controllers/authController.js";
import { loginLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post("/login", loginLimiter, login);
router.post("/generate", generateCard);

export default router;