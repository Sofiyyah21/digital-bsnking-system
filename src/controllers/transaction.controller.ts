import { Request, Response } from "express";

import {
  getTransactionHistory,
  getTransactionStatus,
  nameEnquiry,
  transferFunds,
} from "../services/transaction.service.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

// Name Enquiry Controller
export const enquiry = async (
  req: Request<{ accountNumber: string }>,
  res: Response
): Promise<void> => {
  try {
    const data = await nameEnquiry(
      req.params.accountNumber
    );

    res.status(200).json(data);

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// Transfer Controller
export const transfer = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const transaction = await transferFunds(
      req.body,
      //req.user.id
    );

    res.status(200).json(transaction);

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// Transaction History Controller
export const history = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const transactions = await getTransactionHistory(
      req.user.id
    );

    res.status(200).json();

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};


// Transaction Status Controller
export const status = async (
  req: Request<{ reference: string }>,
  res: Response
): Promise<void> => {
  try {
    const transaction = await getTransactionStatus(
      req.params.reference
    );

    res.status(200).json(transaction);

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};