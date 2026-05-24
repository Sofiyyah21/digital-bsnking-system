import express from "express";
import {
  checkBalance,
  openAccount,
} from "../controllers/account.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", protect, openAccount);
router.get("/balance", protect, checkBalance);

export default router;