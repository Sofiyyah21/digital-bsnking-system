import mongoose, { Schema } from "mongoose";

const accountSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    accountNumber: {
      type: String,
      unique: true,
      required: true,
    },
    accountName: {
      type: String,
      required: true,
    },
    balance: {
      type: Number,
      default: 15000,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Account", accountSchema);