const db = require("../config/db");

exports.getCategories = (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.createCategory = (req, res) => {
  const { category_name, status } = req.body;
  db.query(
    "INSERT INTO categories (category_name, status) VALUES (?, ?)",
    [category_name, status],
    () => res.json({ message: "Category added" })
  );
};

exports.updateCategory = (req, res) => {
  const { id, category_name, status } = req.body;
  db.query(
    "UPDATE categories SET category_name=?, status=? WHERE id=?",
    [category_name, status, id],
    () => res.json({ message: "Category updated" })
  );
};

exports.deleteCategory = (req, res) => {
  db.query(
    "DELETE FROM categories WHERE id=?",
    [req.params.id],
    () => res.json({ message: "Category deleted" })
  );
};
