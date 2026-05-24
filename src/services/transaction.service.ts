import Account from "../models/account.model.js";
import Transaction from "../models/transaction.model.js";
import { v4 as uuid } from "uuid";
import { interBankTransfer } from "./nibss.service.js";

export const nameEnquiry = async (accountNumber: string) => {
  const account = await Account.findOne({
    accountNumber,
  });

  if (!account) {
    throw new Error("Account not found");
  }

  return {
    accountName: account.accountName,
    accountNumber: account.accountNumber,
  };
};

export const transferFunds = async (payload: any) => {
  const {
    senderAccountNumber,
    receiverAccountNumber,
    amount,
    bankCode,
    userId,
  } = payload;

  const sender = await Account.findOne({
    accountNumber: senderAccountNumber,
  }
  );;

  if (!sender) {
    throw new Error("Sender account not found");
  }

  if (sender.balance < amount) {
    throw new Error("Insufficient funds");
  }

  const reference = uuid();

  const receiver = await Account.findOne({
    accountNumber: receiverAccountNumber,
  });

  if (!receiver) {
    // Interbank transfer
    const interBankResponse = await interBankTransfer({
      senderAccountNumber,
      receiverAccountNumber,
      amount,
      bankCode,
      reference,
    });

    if (!interBankResponse.success) {
      throw new Error("Interbank transfer failed");
    }

    sender.balance -= amount;
    await sender.save();
  } else {
    // Intra-bank transfer
    sender.balance -= amount;
    receiver!.balance += amount;

    await sender.save();
    await receiver.save();
  }

  const transaction = await Transaction.create({
    senderAccount: senderAccountNumber,
    receiverAccount: receiverAccountNumber,
    amount,
    reference,
    user: userId,
  });

  return transaction;
};


export const getTransactionStatus = async (reference: string) => {
  return await Transaction.findOne({
    reference,
  });
};

export const getTransactionHistory = async (userId: string) => {
  return await Transaction.find({
    user: userId,
  }).sort({ createdAt: -1});
};