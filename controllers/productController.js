const db = require("../config/db");

exports.getProducts = (req, res) => {
  db.query(
    `SELECT p.*, c.category_name 
     FROM products p 
     JOIN categories c ON p.category_id = c.id`,
    (err, result) => res.json(result)
  );
};

exports.addProduct = (req, res) => {
  const {
    category_id,
    product_name,
    price,
    stock,
    description,
    image,
    status
  } = req.body;

  db.query(
    `INSERT INTO products
    (category_id, product_name, price, stock, description, image, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [category_id, product_name, price, stock, description, image, status],
    () => res.json({ message: "Product added" })
  );
};

exports.updateProduct = (req, res) => {
  const { id, price, stock, status } = req.body;
  db.query(
    "UPDATE products SET price=?, stock=?, status=? WHERE id=?",
    [price, stock, status, id],
    () => res.json({ message: "Product updated" })
  );
};

exports.deleteProduct = (req, res) => {
  db.query(
    "DELETE FROM products WHERE id=?",
    [req.params.id],
    () => res.json({ message: "Product deleted" })
  );
};
