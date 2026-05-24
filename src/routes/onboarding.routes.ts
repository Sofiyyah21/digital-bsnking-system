import express from "express";
import { onboarding } from "../controllers/onboarding.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/verify", protect, onboarding);

export default router;