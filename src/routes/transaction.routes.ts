import express from "express";

import {
  enquiry,
  transfer,
  history,
  status,
} from "../controllers/transaction.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();


// Name Enquiry Route
router.get(
  "/enquiry/:accountNumber",
  protect,
  enquiry
);


// Transfer Route
router.post(
  "/transfer",
  protect,
  transfer
);


// Transaction History Route
router.get(
  "/history",
  protect,
  history
);


// Transaction Status Route
router.get(
  "/status/:reference",
  protect,
  status
);


export default router;