import { createServer } from "http";
import mysql from "mysql2/promise";
import { json } from "stream/consumers";

const PORT = 5000;
function setCorsHeaders(response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

// create DB connection pool

const mysqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "employee_db",
  password: "isaac",
});

const server = createServer(async (request, response) => {
  setCorsHeaders(response);

  // Handle preflight OPTIONS request
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }
  //
  //
  // ---------------- GET all employees ----------------
  if (request.url === "/employees" && request.method === "GET") {
    try {
      console.log("Fetching employee details.....");
      const [rows, fields] = await mysqlPool.query(
        "SELECT * FROM employee_users"
      );
      console.log(" rows are: ", rows);

      //   console.log(
      //     "fields:",
      //     fields.map((f) => f.name)
      //   ); // column names
      response.writeHead(200, {
        "Content-Type": "application/json",
      });
      response.end(
        JSON.stringify(
          {
            employeesDetails: rows,
          },
          null,
          2
        )
      );
    } catch (error) {
      console.error(error);
      response.writeHead(200, {
        "Content-Type": "text/plain",
      });

      response.end(JSON.stringify("Server error while fetching employees."));
    }
  }
  // // ---------------- end ----------------
  //
  //
  //
  // ---------------- Insert new employee ----------------
  else if (request.url === "/employees" && request.method === "POST") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });

    request.on("end", async () => {
      try {
        const body_data = JSON.parse(body);
        console.log("this is the body data\n\n:::: ", body_data);
        const { id_number, password, email, first_name, last_name } = body_data;

        const [result] = await mysqlPool.query(
          "INSERT INTO employee_users (id_number, password, email, first_name, last_name) VALUES (?, ?, ?, ?, ?)",
          [id_number, password, email, first_name, last_name]
        );

        // console.log("Inserted employee id:", result.insertId);
        response.writeHead(201, {
          "content-Type": "application/json",
        });
        response.end(
          JSON.stringify({
            message: "Employee Created Successfully ",
            insertedId: result.insertId,
          })
        );
      } catch (error) {
        console.error(error);
        response.writeHead(200, {
          "Content-Type": "application/json",
        });
        response.end(
          JSON.stringify({ message: "Server error while signing up employee" })
        );
      }
    });
  }
  //
  //
  //
  // ---------------- Login employee ----------------
  else if (request.url === "/login" && request.method === "POST") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", async () => {
      try {
        const { id_number, password } = JSON.parse(body);
        const [rows] = await mysqlPool.query(
          "SELECT * FROM employee_users WHERE id_number = ? AND password = ?",
          [id_number, password]
        );
        if (rows.length > 0) {
          response.writeHead(200, {
            "Content-Type": "application/json",
          });
          response.end(
            JSON.stringify({ message: "Login Successfull!", user: rows[0] })
          );
        } else {
          response.writeHead(401, { "Content-Type": "application/json" });
          response.end(
            JSON.stringify({
              message: "Invalid Id or password",
            })
          );
        }
      } catch (error) {
        console.error(error);
        response.writeHead(500, { "Content-Type": "application/json" });
        response.end(
          JSON.stringify({
            message: "Server Error During Login",
          })
        );
      }
    });
  } else {
    response.writeHead(404, {
      "Content-Type": "application/json",
    });
    response.end(JSON.stringify("Not Found!"));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port:${PORT}`);
});
