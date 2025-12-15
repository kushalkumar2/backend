const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  getOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const router = express.Router();

router.get("/", auth, getOrders);

router.put("/status", auth, updateOrderStatus);

module.exports = router;
