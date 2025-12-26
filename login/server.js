const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "practice_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

app.post("/addStudent", (req, res) => {
  const { name, email, age } = req.body;

  const sql = "INSERT INTO students (name, email, age) VALUES (?, ?, ?)";
  db.query(sql, [name, email, age], (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error" });

    res.json({ message: "Student added successfully!" });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
