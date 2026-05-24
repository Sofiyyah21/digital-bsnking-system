import { nibssApi } from "../config/axios.js";

export const verifyBVN = async (bvn: string) => {
  const response = await nibssApi.post("/verify/bvn", {
    bvn,
  });

  return response.data;
};

export const verifyNIN = async (nin: string) => {
  const response = await nibssApi.post("/verify/nin", {
    nin,
  });

  return response.data;
};

export const interBankTransfer = async (payload: any) => {
  const response = await nibssApi.post("/transfer/interbank", payload);

  return response.data;
};