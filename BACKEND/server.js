const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.json());
app.use(express.static('public'));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '0425',
    database: 'skillswap',
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('MySQL Connected');
    }
});

// Show all students
app.get('/students', (req, res) => {

    db.query(
        'SELECT * FROM students',
        (err, result) => {

            if (err) {
                console.log(err);
            } else {
                res.json(result);
            }

        }
    );

});

// Registration
app.post('/register', (req, res) => {

    console.log(req.body);

    const {
        name,
        email,
        password,
        college,
        branch,
        year,
        phone,
        skill_have,
        skill_want
    } = req.body;

    const sql = `
    INSERT INTO students
    (
        name,
        email,
        password,
        college,
        branch,
        year,
        phone,
        skill_have,
        skill_want
    )
    VALUES (?,?,?,?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            name,
            email,
            password,
            college,
            branch,
            year,
            phone,
            skill_have,
            skill_want
        ],
        (err, result) => {

            if(err){
                console.log(err);
                res.send(err.message);
            }
            else{
                res.send("Registration Successful");
            }

        }
    );

});
// Login
app.post('/login', (req, res) => {

    console.log("LOGIN DATA:", req.body);

    const { email, password } = req.body;

    const sql = `
    SELECT * FROM students
    WHERE email=? AND password=?
    `;

    db.query(
        sql,
        [email, password],
        (err, result) => {

            console.log("RESULT:", result);

            if (err) {
                console.log(err);
                res.send('Error');
            }
                else if (result.length > 0) {

    res.json({
        success: true,
        user: result[0]
    });

}
else {

    res.json({
        success: false
    });

}

        }
    );

});

// Profile Data
app.get('/profileData', (req, res) => {

    const sql = `
    SELECT *
    FROM students
    ORDER BY id DESC
    LIMIT 1
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.send(err);
        } else {
            res.json(result[0]);
        }

    });

});

// Skill Matches
app.get('/matches', (req, res) => {

    const sql = `
    SELECT
        s1.name AS student1,
        s1.skill_have,
        s1.skill_want,
        s2.name AS student2
    FROM students s1
    JOIN students s2
    ON s1.skill_have = s2.skill_want
    AND s1.skill_want = s2.skill_have
    WHERE s1.id != s2.id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.send('Error');
        } else {
            res.json(result);
        }

    });

});
// profile api
app.get('/student/:id',(req,res)=>{

    const id = req.params.id;

    db.query(
        'SELECT * FROM students WHERE id=?',
        [id],
        (err,result)=>{

            if(err){
                res.send(err);
            }
            else{
                res.json(result[0]);
            }

        }
    );

});
// Test Route
app.get('/test', (req, res) => {
    res.send('Server Working');
});

app.listen(3000, () => {
    console.log('Server Running on Port 3000');
});