const db = require("../config/db");

exports.addEmployee = async (req, res) => {
  const { first_name, last_name, email, phone, hire_date } = req.body;

  await db.query(
    "INSERT INTO employees (first_name, last_name, email, phone, hire_date) VALUES (?, ?, ?, ?, ?)",
    [first_name, last_name, email, phone, hire_date]
  );

  res.json({ message: "Employee Added" });
};

exports.getEmployees = async (req, res) => {
  const [rows] = await db.query("SELECT * FROM employees");
  res.json(rows);
};