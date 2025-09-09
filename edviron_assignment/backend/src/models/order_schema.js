// src/models/Order.js
import mongoose from "mongoose";

const studentInfoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  student_id: { type: String, required: true },
  email: { type: String, required: true },
}, { _id: false });

const orderSchema = new mongoose.Schema(
  {
    // you can store either strings or ObjectId strings — using string keeps it simple
    school_id: { type: String, required: true },   // or ObjectId string
    trustee_id: { type: String, required: true },  // or ObjectId string
    student_info: { type: studentInfoSchema, required: true },
    gateway_name: { type: String, default: "test_gateway" },
    custom_order_id: { type: String, required: true, unique: true },
  },
  { timestamps: true, collection: "orders" }
);

export default mongoose.model("Order", orderSchema);
