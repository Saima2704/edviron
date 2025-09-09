// src/routes/orderRoutes.js
import express from "express";
import { createOrder, getOrders, getOrdersBySchool, getOrderByCustomId } from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // only if you want protected routes

const router = express.Router();

// Public create order (usually created by trustee or system; protect if needed)
router.post("/", /* authMiddleware, */ createOrder);

// Protected list (optional: add authMiddleware to require login)
router.get("/", /* authMiddleware, */ getOrders);

// Orders by school (trustee would call this; protect in production)
router.get("/school/:schoolId", /* authMiddleware, */ getOrdersBySchool);

// Get by custom id
router.get("/by-id/:custom_order_id", /* authMiddleware, */ getOrderByCustomId);

export default router;
