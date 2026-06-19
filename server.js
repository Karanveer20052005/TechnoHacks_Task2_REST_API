const express = require("express");

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Karan" }
];

// GET
app.get("/students", (req, res) => {
    res.json(students);
});
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        res.json(student);
    } else {
        res.status(404).json({
            message: "Student Not Found"
        });
    }
});
// POST
app.post("/students", (req, res) => {
    students.push(req.body);

    res.json({
        message: "Student Added",
        data: req.body
    });
});

// PUT
app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (student) {
        student.name = req.body.name;

        res.json({
            message: "Student Updated",
            student
        });
    } else {
        res.status(404).json({
            message: "Student Not Found"
        });
    }
});

// DELETE
app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.json({
        message: "Student Deleted"
    });
});

app.listen(3000, () => {
    console.log("REST API Running on Port 3000");
});