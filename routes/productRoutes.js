const express = require("express");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/productController");

const router = express.Router();

router.get("/", auth, controller.getProducts);
router.post("/", auth, controller.addProduct);
router.put("/", auth, controller.updateProduct);
router.delete("/:id", auth, controller.deleteProduct);

module.exports = router;
