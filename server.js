const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Database configuration
const config = {
    user: 'your_username',
    password: 'your_password',
    server: 'localhost', 
    database: 'EducationInstituteDB',
    options: {
        encrypt: true, // For Azure
        trustServerCertificate: true // For local development
    }
};

// 1. GET: Fetch Student Profile using your Stored Procedure (sp_GetStudentProfile)
app.get('/api/students/:id', async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request()
            .input('StudentID', sql.Int, req.params.id)
            .execute('sp_GetStudentProfile');
        
        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// 2. GET: View Department-wise Student Count (using your View)
app.get('/api/analytics/dept-count', async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request()
            .query('SELECT * FROM vw_DeptStudentCount');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// 3. POST: Register new Student
app.post('/api/students', async (req, res) => {
    const { regNumber, firstName, lastName, nic, dob, gender, email } = req.body;
    try {
        let pool = await sql.connect(config);
        await pool.request()
            .input('RegNumber', sql.VarChar, regNumber)
            .input('FirstName', sql.VarChar, firstName)
            .input('LastName', sql.VarChar, lastName)
            .input('NIC', sql.VarChar, nic)
            .input('DOB', sql.Date, dob)
            .input('Gender', sql.Char, gender)
            .input('Email', sql.VarChar, email)
            .query(`INSERT INTO Student (RegNumber, FirstName, LastName, NIC, DOB, Gender, Email) 
                    VALUES (@RegNumber, @FirstName, @LastName, @NIC, @DOB, @Gender, @Email)`);
        res.status(201).send("Student registered successfully");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));