const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname)));

const db = new sqlite3.Database("users.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
)
`);

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// CREATE
app.post("/users", (req, res) => {

    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    db.run(
        "INSERT INTO users(name) VALUES(?)",
        [name],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Added Successfully",
                id: this.lastID
            });

        }
    );

});

// READ
app.get("/users", (req, res) => {

    db.all("SELECT * FROM users", [], (err, rows) => {

        if (err) {
            return res.status(500).json(err.message);
        }

        res.json(rows);

    });

});

// UPDATE
app.put("/users/:id", (req, res) => {

    const { name } = req.body;

    db.run(
        "UPDATE users SET name=? WHERE id=?",
        [name, req.params.id],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Updated Successfully"
            });

        }
    );

});

// DELETE
app.delete("/users/:id", (req, res) => {

    db.run(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "User Deleted Successfully"
            });

        }
    );

});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});