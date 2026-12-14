
import express from "express";
import { generateContent } from "../controllers/content.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/generate", protect, generateContent);

export default router;
