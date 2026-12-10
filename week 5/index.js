const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware for processing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Import MongoDB functions from Week4Lab.js
const {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4Lab.js');

// Connect to local MongoDB
const MONGO_URI = 'mongodb://127.0.0.1:27017/Employee';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err.message));


// ==========================================
// EXERCISE 1: HOME ROUTE
// ==========================================
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});


// ==========================================
// EXERCISE 2: ABOUT ROUTE
// ==========================================
app.get('/about', (req, res) => {
    res.send('This is a basic Express application');
});


// ==========================================
// EXERCISE 2: URL PARAMETERS
// ==========================================
app.get('/users/:userId/books/:bookId', (req, res) => {
    res.json(req.params);
});


// ==========================================
// EXERCISE 3: GET ALL STUDENTS
// ==========================================
app.get('/GetStudents', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        try {
            res.status(200).json({
                status: true,
                statusCode: 200,
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method,
                studentData: JSON.parse(data)
            });
        } catch (error) {
            res.status(500).json({
                status: false,
                message: 'Invalid JSON in Students.json'
            });
        }
    });
});


// ==========================================
// EXERCISE 3: GET STUDENT BY ID
// ==========================================
app.get('/GetStudent/:id', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        try {
            const students = JSON.parse(data);
            const student = students['Student' + req.params.id];

            if (student) {
                return res.status(200).json(student);
            }

            return res.status(404).json({
                status: false,
                statusCode: 404,
                message: 'Student Not Found',
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        } catch (error) {
            return res.status(500).json({
                status: false,
                message: 'Invalid JSON in Students.json'
            });
        }
    });
});


// ==========================================
// STUDENT INFORMATION FORM
// ==========================================
app.get('/studentinfo', (req, res) => {
    res.sendFile('StudentInfo.html', {
        root: __dirname
    });
});


// ==========================================
// HANDLE STUDENT FORM SUBMISSION
// ==========================================
app.post('/submit-data', (req, res) => {
    const name = `${req.body.firstName || ''} ${req.body.lastName || ''}`.trim();
    const age = req.body.myAge;
    const gender = req.body.gender;
    const qualification = req.body.Qual || [];

    console.log('Student form submitted');
    console.log(req.body);

    res.json({
        status: true,
        message: 'Form Details',
        data: {
            name,
            email: req.body.email,
            age,
            gender,
            qualification
        }
    });
});


// ==========================================
// MONGODB: DISPLAY PERSON FORM
// ==========================================
app.get('/Showform', (req, res) => {
    res.sendFile('Personform.html', {
        root: __dirname
    });
});


// ==========================================
// MONGODB: INSERT ONE PERSON
// ==========================================
app.post('/insertOne', async (req, res) => {
    try {
        const { name, age, gender, salary } = req.body;

        if (!name) {
            return res.status(400).json({
                status: false,
                message: 'Name is required'
            });
        }

        const result = await insertOne(
            name,
            age,
            gender,
            salary
        );

        return res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: INSERT MANY PEOPLE
// ==========================================
app.post('/insertMany', async (req, res) => {
    try {
        const result = await insertMany();

        return res.status(201).json({
            status: true,
            message: 'People inserted successfully',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: FIND ALL PEOPLE
// ==========================================
app.get('/persons', async (req, res) => {
    try {
        const result = await findAll();
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: FIND FEMALES AGED 30 OR ABOVE
// ==========================================
app.get('/females-over-30', async (req, res) => {
    try {
        const result = await findFemalesOver30();
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: COUNT DOCUMENTS
// ==========================================
app.get('/count', async (req, res) => {
    try {
        const result = await countDocuments();

        return res.status(200).json({
            status: true,
            totalDocuments: result
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: UPDATE FEMALE SALARIES
// ==========================================
app.put('/update-female-salaries', async (req, res) => {
    try {
        const result = await updateManyPersons();

        return res.status(200).json({
            status: true,
            message: 'Female salaries updated successfully',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// MONGODB: DELETE PEOPLE AGED 45 OR ABOVE
// ==========================================
app.delete('/delete-age-45-plus', async (req, res) => {
    try {
        const result = await deleteManyPersons();

        return res.status(200).json({
            status: true,
            message: 'Matching people deleted',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
});


// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});