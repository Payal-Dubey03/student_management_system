const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const db = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// GET API
app.get('/students', (req, res) => {

    db.query('SELECT * FROM students', (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(result);
    });

});

//POST API
app.post('/students', (req, res) => {

    const { name, branch, city } = req.body;

    const sql = 
        'INSERT INTO students (name, branch, city) VALUES (?, ?, ?)';

    db.query(sql, [name, branch, city], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: 'Student added successfully!',
            studentId: result.insertId
        });

    });

});

//DELETE API
app.delete('/students/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM students WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully!'
        });

    });

});

//PUT API
app.put('/students/:id', (req, res) => {

    const id = req.params.id;

    const { name, branch, city } = req.body;

    const sql = `
        UPDATE students
        SET name = ?, branch = ?, city = ?
        WHERE id = ?
    `;

    db.query(sql, [name, branch, city, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student updated successfully!'
        });

    });
});

// Start server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});