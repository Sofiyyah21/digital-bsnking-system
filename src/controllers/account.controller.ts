import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware.js";
import {
  createAccount,
  getBalance,
} from "../services/account.service.js";

export const openAccount = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const account = await createAccount(req.user.id);

    res.status(201).json(account);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const checkBalance = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const response = await getBalance(req.user!.id);

    res.status(200).json(response);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};