import mongoose, { Schema } from "mongoose";

const transactionSchema = new Schema(
  {
    senderAccount: {
      type: String,
    },
    receiverAccount: {
      type: String,
      required: true,
    },
    receiverBank: {
      type: String,
    },
    amount: {
      type: Number,
      required: true,
    },
    reference: {
      type: String,
      unique: true,
      required: true,
    },
    type: {
      type: String,
      enum: ["INTRA", "INTER"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Transaction", transactionSchema);