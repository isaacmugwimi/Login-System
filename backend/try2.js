import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
// Allows frontend and backend communicate

const PORT = 5000;
const app = express();

// ---------- Middleware ----------
app.use(cors());
app.use(express.json()); //parse json body

const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "employee_db",
  password: "isaac",
});

// ---------- Routes ----------
// Get all employees
app.get("/", async (request, response) => {
  try {
    console.log("Fetching employee details...");
    const [rows] = await mysqlPool.query("SELECT * FROM employee_users");
    console.log("\n\n rows are: ", rows);
    response.status(200).json({ employeesDetails: rows });
  } catch (error) {
    console.error(error);
    response
      .status(500)
      .json({ message: "Server error while fetching employees." });
  }
});

// 
// 
// 
// Insert new employee (Signup)
app.post("/employees", async (request, response) => {
  try {
    const { id_number, password, email, first_name, last_name } = request.body;
    const [results] = await mysqlPool.query(
      "INSERT INTO employee_users (id_number, password, email, first_name, last_name) VALUES (?, ?, ?, ?, ?)",
      [id_number, password, email, first_name, last_name]
    );
    response.status(201).json({
      message: "Employee created successfully!",
      inserted: results.insertId,
    });
  } catch (error) {
    console.error(error);
    response
      .status(500)
      .json({ message: "Server Error while updating employees" });
  }
});
// 
// 
// 
// ---------------- Login employee ----------------
app.post("/login",async (request, response)=>{
  try {
    const {id_number,password}=request.body
    const [rows]=await mysqlPool.query( "SELECT * FROM employee_users WHERE id_number = ? AND password = ?",
          [id_number, password])
    
          if(rows.length>0){
            response.status(200).json({
              message:"Login Successful!",
              user:rows[0]
            })
          }
          else{
            response.status(401).json({
              message:"Invalid Id or Password!"
            })
          }
    
  } catch (error) {
    response.status(500).json({
      message:"Server Error while login in up employee"
    })
  }
})

//
//
//
//
// Fallback route (404)
app.use((request, response)=>{
  response.status(404).json({message:"Page Not Found!"})
})
//
//
app.listen(PORT, () => {
  console.log(`🚀 Server running on port: ${PORT}`);
});
