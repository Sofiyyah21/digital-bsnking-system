import { Request, Response } from 'express';
import { registerUser } from '../services/auth.service.js'; 

export const register = async (req: Request, res: Response) => {
  try {
    const response = await registerUser(req.body);
    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};