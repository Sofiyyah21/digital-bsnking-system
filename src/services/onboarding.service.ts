import User from "../models/user.model.js";
import { verifyBVN, verifyNIN } from "./nibss.service.js";

export const onboardCustomer = async (payload: any) => {
  const {
    verificationType,
    verificationNumber,
  } = payload;

  let verificationResponse;

  if (verificationType === "BVN") {
    verificationResponse = await verifyBVN(verificationNumber);
  } else {
    verificationResponse = await verifyNIN(verificationNumber);
  }

  if (!verificationResponse.success) {
    throw new Error("Verification failed");
  }

  const user = await User.create({
    ...payload,
    isVerified: true,
  });

  return user;
};