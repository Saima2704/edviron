// src/routes/transactionRoutes.js
import express from "express";
import { getTransactions, getTransactionsBySchool, getTransactionStatus } from "../controllers/transactionController.js";

const router = express.Router();

// GET /transactions
router.get("/", getTransactions);

// GET /transactions/school/:schoolId
router.get("/school/:schoolId", getTransactionsBySchool);

// GET /transaction-status/:custom_order_id
router.get("/status/:custom_order_id", getTransactionStatus);

export default router;
