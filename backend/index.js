import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDb } from "./lib/config.js";
import authRouter from "./routes/auth.routes.js";
import contentRoutes from "./routes/content.routes.js";
import cors from "cors";

dotenv.config();
const app = express();

// মিডলওয়্যার
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// ডাটাবেস কানেকশন মিডলওয়্যার (Vercel-এর জন্য নিরাপদ)
app.use(async (req, res, next) => {
  await connectDb();
  next();
});

// রুটস
app.get("/", (req, res) => {
  res.send("API is running successfully!");
});
app.use("/api/auth", authRouter);
app.use("/api/content", contentRoutes);

// লোকাল ডেভেলপমেন্টের জন্য (Vercel-এ এটি রান হবে না)
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Vercel-এর জন্য অ্যাপ এক্সপোর্ট করা বাধ্যতামূলক
export default app;