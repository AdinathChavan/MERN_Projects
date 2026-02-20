const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",          // MySQL username
  password: "abc4356@",  // MySQL password
  database: "ecommerse_app"
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ MySQL connected successfully");
  }
});

module.exports = db;
