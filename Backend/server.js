const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors()); // CORS should ideally come before express.json()
app.use(express.json()); 

mongoose.connect('mongodb://127.0.0.1:27017/collegeDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    rollNumber: { type: String, required: true }
});
const Student = mongoose.model('Student', studentSchema);

// 1. CREATE: Handle Form Submission
app.post('/register', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).json({ message: 'Registration successful!' });
    } catch (error) {
        res.status(500).json({ message: 'Error saving data', error });
    }
});

// 2. READ: Fetch all registered students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// 3. DELETE: Remove a student by ID (NEW FEATURE)
app.delete('/students/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student' });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));