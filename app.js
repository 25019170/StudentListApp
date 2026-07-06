const express = require('express');
const mysql = require('mysql2');

const app = express();

// MySQL Connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_supermarketapp'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// View Engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Display all students
app.get('/', (req, res) => {

    const sql = "SELECT * FROM student";

    connection.query(sql, (error, results) => {

        if (error) {
            console.log(error);
            res.send("Error retrieving students");
        } else {
            res.render('index', {
                students: results
            });
        }

    });

});

// Display Add Student page
app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

// Add Student
app.post('/addStudent', (req, res) => {

    const { name, dob, contact, image } = req.body;

    const sql = `
        INSERT INTO student (name, dob, contact, image)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(sql, [name, dob, contact, image], (error, results) => {

        if (error) {
            console.log(error);
            res.send("Error adding student");
        } else {
            res.redirect('/');
        }

    });

});

app.get('/editStudent/:id', (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM student WHERE studentId = ?";

    connection.query(sql, [id], (error, results) => {

        if (error) {
            console.log(error);
            res.send("Error retrieving student");
        } else {
            res.render('editStudent', {
                student: results[0]
            });
        }

    });

});

app.post('/editStudent/:id', (req, res) => {

    const id = req.params.id;

    const { name, dob, contact, image } = req.body;

    const sql = `
        UPDATE student
        SET name=?, dob=?, contact=?, image=?
        WHERE studentId=?
    `;

    connection.query(sql,
        [name, dob, contact, image, id],
        (error, results) => {

            if (error) {
                console.log(error);
                res.send("Error updating student");
            } else {
                res.redirect('/');
            }

        });

});

app.get('/deleteStudent/:id', (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM student WHERE studentId=?";

    connection.query(sql, [id], (error, results) => {

        if (error) {
            console.log(error);
            res.send("Error deleting student");
        } else {
            res.redirect('/');
        }

    });

});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});