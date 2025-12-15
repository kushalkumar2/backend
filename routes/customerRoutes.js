const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  getCustomers,
} = require("../controllers/customerController");

const router = express.Router();

router.get("/", auth, getCustomers);

module.exports = router;
