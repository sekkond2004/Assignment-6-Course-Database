const sqlite3 = require("sqlite3").verbose();

// create database
const db = new sqlite3.Database("./university.db", (err) => {
  if (err) {
    return console.error(err.message);
  }
  console.log("Connected to SQLite database.");
});

// create courses table
db.run(`
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  courseCode TEXT,
  title TEXT,
  credits INTEGER,
  description TEXT,
  semester TEXT
)
`, (err) => {
  if (err) {
    return console.error(err.message);
  }
  console.log("Courses table created successfully.");
});

// close database
db.close();