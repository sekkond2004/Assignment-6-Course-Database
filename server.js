const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

app.use(express.json());

const db = new sqlite3.Database("./university.db");


// GET all courses
app.get("/api/courses", (req, res) => {
  db.all("SELECT * FROM courses", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});


// GET course by ID
app.get("/api/courses/:id", (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM courses WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (!row) {
      res.status(404).json({ message: "Course not found" });
      return;
    }

    res.json(row);
  });
});


// POST new course
app.post("/api/courses", (req, res) => {

  const { courseCode, title, credits, description, semester } = req.body;

  const sql = `
  INSERT INTO courses (courseCode, title, credits, description, semester)
  VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [courseCode, title, credits, description, semester], function(err) {

    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }

    res.status(201).json({
      id: this.lastID,
      message: "Course created"
    });

  });

});


// PUT update course
app.put("/api/courses/:id", (req, res) => {

  const id = req.params.id;
  const { courseCode, title, credits, description, semester } = req.body;

  const sql = `
  UPDATE courses
  SET courseCode=?, title=?, credits=?, description=?, semester=?
  WHERE id=?
  `;

  db.run(sql, [courseCode, title, credits, description, semester, id], function(err) {

    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }

    if (this.changes === 0) {
      res.status(404).json({ message: "Course not found" });
      return;
    }

    res.json({ message: "Course updated" });

  });

});


// DELETE course
app.delete("/api/courses/:id", (req, res) => {

  const id = req.params.id;

  db.run("DELETE FROM courses WHERE id=?", [id], function(err) {

    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (this.changes === 0) {
      res.status(404).json({ message: "Course not found" });
      return;
    }

    res.json({ message: "Course deleted" });

  });

});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});