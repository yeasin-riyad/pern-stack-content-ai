
import express from "express";
import {
  generateContent,
  getMyContent,
} from "../controllers/content.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/generate", protect, generateContent);
router.get("/my-content", protect, getMyContent);

export default router;
