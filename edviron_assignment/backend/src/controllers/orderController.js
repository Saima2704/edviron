// src/controllers/orderController.js
import Order from "../models/order_schema.js";
import OrderStatus from "../models/order_status_schema.js";
import { nanoid } from "nanoid";

/**
 * Create a new Order (and a pending OrderStatus record).
 * Request body expected:
 * {
 *   school_id, trustee_id,
 *   student_info: { name, student_id, email },
 *   gateway_name, order_amount
 * }
 */
export const createOrder = async (req, res) => {
  try {
    const { school_id, trustee_id, student_info, gateway_name, order_amount } = req.body;

    // Basic validation
    if (!school_id || !trustee_id || !student_info || !student_info.name || !student_info.student_id || !student_info.email) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // create a custom order id (can change format as needed)
    const custom_order_id = `ORD-${Date.now()}-${nanoid(6)}`;

    // Create order
    const order = new Order({
      school_id,
      trustee_id,
      student_info: {
        name: student_info.name,
        student_id: student_info.student_id,
        email: student_info.email,
      },
      gateway_name: gateway_name || "test_gateway",
      custom_order_id,
    });

    const savedOrder = await order.save();

    // Create initial OrderStatus (pending)
    const orderStatus = new OrderStatus({
      collect_id: savedOrder._id,
      order_amount: order_amount || 0,
      transaction_amount: 0,
      payment_mode: "upi",
      status: "pending",
      custom_order_id,
    });

    await orderStatus.save();

    // Return the created order and status summary
    return res.status(201).json({
      message: "Order created",
      order: savedOrder,
      order_status: {
        status: "pending",
        custom_order_id,
      },
    });
  } catch (err) {
    console.error("createOrder error:", err);
    // handle duplicate custom_order_id just in case
    if (err.code === 11000) {
      return res.status(500).json({ message: "Duplicate order id. Try again" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all orders (with optional pagination & filters)
export const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, school_id, status } = req.query;
    const skip = (page - 1) * limit;

    // Base query
    const query = {};
    if (school_id) query.school_id = school_id;

    // If status filter requested, join with order_status collection by custom_order_id
    if (!status) {
      const orders = await Order.find(query).sort({ createdAt: -1 }).skip(Number(skip)).limit(Number(limit));
      return res.json({ page, limit, data: orders });
    } else {
      // find matching order_status documents
      const statuses = await OrderStatus.find({ status }).select("custom_order_id");
      const ids = statuses.map(s => s.custom_order_id);
      query.custom_order_id = { $in: ids };
      const orders = await Order.find(query).sort({ createdAt: -1 }).skip(Number(skip)).limit(Number(limit));
      return res.json({ page, limit, data: orders });
    }
  } catch (err) {
    console.error("getOrders error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get orders for a specific school
export const getOrdersBySchool = async (req, res) => {
  try {
    const { schoolId } = req.params;
    const orders = await Order.find({ school_id: schoolId }).sort({ createdAt: -1 });
    return res.json({ count: orders.length, data: orders });
  } catch (err) {
    console.error("getOrdersBySchool error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get order by custom_order_id (and include latest status)
export const getOrderByCustomId = async (req, res) => {
  try {
    const { custom_order_id } = req.params;
    const order = await Order.findOne({ custom_order_id });
    if (!order) return res.status(404).json({ message: "Order not found" });

    const status = await OrderStatus.findOne({ custom_order_id }).sort({ createdAt: -1 });

    return res.json({ order, status });
  } catch (err) {
    console.error("getOrderByCustomId error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
