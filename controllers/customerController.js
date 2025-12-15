const db = require("../config/db");

exports.getCustomers = (req, res) => {
  db.query("SELECT * FROM customers", (err, result) => {
    res.json(result);
  });
};
