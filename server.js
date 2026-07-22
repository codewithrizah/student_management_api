const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample Data
let students = [
  {
    id: 1,
    name: "Rahul Kumar",
    department: "CSE",
    email: "rahul@gmail.com"
  },
  {
    id: 2,
    name: "Anjali",
    department: "ECE",
    email: "anjali@gmail.com"
  },
  {
    id: 3,
    name: "Arjun",
    department: "ME",
    email: "arjun@gmail.com"
  }
];

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Student Management Backend API is Running Successfully"
  });
});

// GET All Students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET Student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.json(student);
});

// POST Add Student
app.post("/students", (req, res) => {

  const { name, department, email } = req.body;

  if (!name || !department || !email) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    department,
    email
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });

});

// DELETE Student
app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  students = students.filter(student => student.id !== id);

  res.json({
    message: "Student deleted successfully"
  });

});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});