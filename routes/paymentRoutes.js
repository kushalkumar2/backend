const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  getPayments,
} = require("../controllers/paymentController");

const router = express.Router();

router.get("/", auth, getPayments);

module.exports = router;
