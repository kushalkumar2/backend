const db = require("../config/db");

exports.getPayments = (req, res) => {
  db.query(
    `SELECT p.*, o.total_amount 
     FROM payments p
     JOIN orders o ON p.order_id = o.id`,
    (err, result) => res.json(result)
  );
};
