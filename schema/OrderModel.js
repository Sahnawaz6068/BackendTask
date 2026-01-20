import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userName:String,
    razorpayOrderId: String,
    amount: Number,
    currency: String,
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILES"],
      default: "PENDING",
    },
  },
  { timestamps: true },
);

// module.exports = mongoose.model("Order", orderSchema);

export default mongoose.model("Order", orderSchema)
