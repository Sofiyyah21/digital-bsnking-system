import { Request, Response } from "express";
import { onboardCustomer } from "../services/onboarding.service.js";

export const onboarding = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await onboardCustomer(req.body);

    res.status(201).json({
      message: "Onboarding successful",
      user,
    });
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};