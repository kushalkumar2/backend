const db = require("../config/db");

exports.getOrders = (req, res) => {
  db.query(
    `SELECT o.*, c.name AS customer_name
     FROM orders o
     JOIN customers c ON o.customer_id = c.id`,
    (err, result) => res.json(result)
  );
};

exports.updateOrderStatus = (req, res) => {
  const { id, status } = req.body;
  db.query(
    "UPDATE orders SET status=? WHERE id=?",
    [status, id],
    () => res.json({ message: "Order status updated" })
  );
};
