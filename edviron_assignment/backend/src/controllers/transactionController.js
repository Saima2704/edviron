// src/controllers/transactionController.js
import Order from "../models/order_schema.js";
import OrderStatus from "../models/order_status_schema.js";

/**
 * GET /transactions
 * Returns all transactions (Order + OrderStatus) with pagination and sorting
 */
export const getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = "createdAt", order = "desc" } = req.query;
    const skip = (page - 1) * limit;
    const sortOrder = order === "asc" ? 1 : -1;

    // Join Order + OrderStatus on custom_order_id
    const transactions = await Order.aggregate([
      {
        $lookup: {
          from: "order_status",
          localField: "custom_order_id",
          foreignField: "custom_order_id",
          as: "status"
        }
      },
      { $unwind: "$status" },
      { $sort: { [sort]: sortOrder } },
      { $skip: Number(skip) },
      { $limit: Number(limit) }
    ]);

    res.json({
      page: Number(page),
      limit: Number(limit),
      count: transactions.length,
      data: transactions
    });
  } catch (err) {
    console.error("getTransactions error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * GET /transactions/school/:schoolId
 * Returns all transactions for a given school
 */
export const getTransactionsBySchool = async (req, res) => {
  try {
    const { schoolId } = req.params;

    const transactions = await Order.aggregate([
      { $match: { school_id: schoolId } },
      {
        $lookup: {
          from: "order_status",
          localField: "custom_order_id",
          foreignField: "custom_order_id",
          as: "status"
        }
      },
      { $unwind: "$status" }
    ]);

    res.json({ count: transactions.length, data: transactions });
  } catch (err) {
    console.error("getTransactionsBySchool error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * GET /transaction-status/:custom_order_id
 * Returns current status of a transaction
 */
export const getTransactionStatus = async (req, res) => {
  try {
    const { custom_order_id } = req.params;

    const order = await Order.findOne({ custom_order_id });
    if (!order) return res.status(404).json({ message: "Order not found" });

    const status = await OrderStatus.findOne({ custom_order_id }).sort({ createdAt: -1 });

    if (!status) return res.status(404).json({ message: "Order status not found" });

    res.json({ order, status });
  } catch (err) {
    console.error("getTransactionStatus error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
