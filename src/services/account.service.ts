import Account from "../models/account.model.js";
import User from "../models/user.model.js";
import { generateAccountNumber } from "../utils/accountNumber.js";

export const createAccount = async (userId: string) => {
  const existingAccount = await Account.findOne({
    user: userId,
  });

  if (existingAccount) {
    throw new Error("Customer already has an account");
  }

  const user = await User.findById(userId);

  if (!user || !user.isVerified) {
    throw new Error("User not verified");
  }

  const account = await Account.create({
    user: userId,
    accountNumber: generateAccountNumber(),
    accountName: `${user.firstName} ${user.lastName}`,
    balance: 15000,
  });

  return account;
};

export const getBalance = async (userId: string) => {
  return await Account.findOne({
    user: userId,
  });
};