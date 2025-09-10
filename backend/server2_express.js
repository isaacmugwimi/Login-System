import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const PORT = 5000;
const app = express();

// ---------- Middleware ----------
app.use(cors()); // handles CORS automatically
app.use(express.json()); // parse JSON body

// ---------- MySQL Pool ----------
const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "employee_db",
  password: "isaac",
});

// ---------- Routes ----------

// Get all employees
app.get("/employees", async (req, res) => {
  try {
    console.log("Fetching employee details...");
    const [rows] = await mysqlPool.query("SELECT * FROM employee_users");

    res.status(200).json({
      employeesDetails: rows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching employees." });
  }
});

// Insert new employee (Signup)
app.post("/employees", async (req, res) => {
  try {
    const { id_number, password, email, first_name, last_name } = req.body;

    const [result] = await mysqlPool.query(
      "INSERT INTO employee_users (id_number, password, email, first_name, last_name) VALUES (?, ?, ?, ?, ?)",
      [id_number, password, email, first_name, last_name]
    );

    res.status(201).json({
      message: "Employee Created Successfully",
      insertedId: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server error while signing up employee" });
  }
});

// Login employee
app.post("/login", async (req, res) => {
  try {
    const { id_number, password } = req.body;

    const [rows] = await mysqlPool.query(
      "SELECT * FROM employee_users WHERE id_number = ? AND password = ?",
      [id_number, password]
    );

    if (rows.length > 0) {
      res.status(200).json({
        message: "Login Successful!",
        user: rows[0],
      });
    } else {
      res.status(401).json({ message: "Invalid Id or password" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error During Login" });
  }
});

// Fallback route (404)
app.use((req, res) => {
  res.status(404).json({ message: "Not Found!" });
});

// ---------- Start Server ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port: ${PORT}`);
});
