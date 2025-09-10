

import { createServer } from "http";
import mysql from "mysql2/promise";

const PORT = process.env.PORT || 3000;

// ✅ Create DB connection pool
const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "employee_db",
  password: "isaac",
});

// ✅ Helper function to send JSON responses
function sendJSON(response, statusCode, data) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(data, null, 2));
}

// ✅ Create server
const server = createServer(async (req, res) => {
  try {
    // ---------------- READ (GET all employees) ----------------
    if (req.url === "/employees" && req.method === "GET") {
      const [rows] = await mysqlPool.query("SELECT * FROM test_employees");
      return sendJSON(res, 200, { employees: rows });
    }

    // ---------------- CREATE (POST new employee) ----------------
    if (req.url === "/employees" && req.method === "POST") {
      let body = "";
      req.on("data", chunk => { body += chunk; });
      req.on("end", async () => {
        const data = JSON.parse(body); // Expect { name: "John", role: "Dev" }
        await mysqlPool.query("INSERT INTO test_employees (name, role) VALUES (?, ?)", [
          data.name,
          data.role,
        ]);
        sendJSON(res, 201, { message: "Employee created" });
      });
      return;
    }

    // ---------------- UPDATE (PUT employee by id) ----------------
    if (req.url.startsWith("/employees/") && req.method === "PUT") {
      const id = req.url.split("/")[2]; // /employees/5 → 5
      let body = "";
      req.on("data", chunk => { body += chunk; });
      req.on("end", async () => {
        const data = JSON.parse(body);
        await mysqlPool.query("UPDATE test_employees SET name=?, role=? WHERE id=?", [
          data.name,
          data.role,
          id,
        ]);
        sendJSON(res, 200, { message: "Employee updated" });
      });
      return;
    }

    // ---------------- DELETE (employee by id) ----------------
    if (req.url.startsWith("/employees/") && req.method === "DELETE") {
      const id = req.url.split("/")[2];
      await mysqlPool.query("DELETE FROM test_employees WHERE id=?", [id]);
      return sendJSON(res, 200, { message: "Employee deleted" });
    }

    // ---------------- 404 Fallback ----------------
    sendJSON(res, 404, { message: "Route not found" });

  } catch (error) {
    console.error("Server error:", error);
    sendJSON(res, 500, { message: "Internal Server Error" });
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
