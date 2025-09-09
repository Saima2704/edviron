// src/models/OrderStatus.js
import mongoose from "mongoose";

const orderStatusSchema = new mongoose.Schema(
  {
    collect_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    order_amount: { type: Number, required: true },
    transaction_amount: { type: Number, default: 0 }, // actual paid
    payment_mode: { type: String, enum: ["upi", "card", "netbanking", "wallet", "cash"], default: "upi" },
    status: { type: String, enum: ["pending", "success", "failed"], default: "pending" },
    payment_message: { type: String },
    error_message: { type: String },
    payment_time: { type: Date },
    custom_order_id: { type: String, required: true }, // link to order's custom_order_id
  },
  { timestamps: true, collection: "order_status" }
);

export default mongoose.model("OrderStatus", orderStatusSchema);
