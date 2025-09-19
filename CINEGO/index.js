// loads express, sql, path, fs modules
const express = require ("express");
const bcrypt = require('bcryptjs');
const mysql = require ("mysql2");
const path = require ("path");
const fs = require ("fs");

const port = 8088;
const app = express();
const saltRounds = 10;
const defaultPassword = "cinego@random";

// connects to the sql
const db = mysql.createConnection({
    host: 'localhost', // Add your localhost
    user: 'root',   // Add your user
    // password: '5566',
    database: 'cinego'  // Add the database that has the tables.
});

// provides static files (css, javascript, json and images) to be utilised from 'public' folder
app.use(express.static(path.join(__dirname,'./public')));
// app.use(express.static('public'));

// including nested data for 'extended'.
app.use(express.urlencoded({ extended: true }));

// sets view engine as hbs that will render html views
app.set('view engine', 'hbs');

// connects to the database
db.connect ((error)=>{
    if(error){
        console.log(error)
    }
        else {
            console.log("MySql connected..")
        }
       
})

// sets routing for root path using the routes defined in 'pages.js'
app.use('/',require('./routes/pages'));
app.use('/authorisation',require('./routes/authorisation'));

// a function that converts the sql 'movies' table into a json file to be used by the hbs to display relevant information
const sqlToJSON = function() {
    
    // selects all attributes of every movie and stores them into the constant 'data'
    db.query('SELECT * FROM movies', (err, result) => {
            if (err) throw err
    
    const data = { movies: result}

    // writes a json file 'movies' that will be found in the public folder
    // stringifies the data collected from the sql to be then stored into the json file,
    // extra parameters (2) are included to indent data so that the file is easy to read
    fs.writeFile('public/movies.json', JSON.stringify(data, null, 2), err => {
        if (err) {throw err}
        console.log('Data added to JSON');
    });
   

    });


};
// Adds a default password 'cinego@random' 
const setHashPassword = function(){
    //Clearing the existing data in the authorised table 
    db.query('TRUNCATE authorised', (err, result)=>{
        if (err) throw err;
    });
//Generating a hashed password using bcrypt
    bcrypt.hash(defaultPassword, saltRounds, (err, hash) => {
        if (err) throw err;
        //Inserting the hashed password into the 'authorised' table 
        db.query("INSERT INTO authorised VALUES (?)", [hash], (err, result)=>{
            console.log("Inserted hashed password");
        })
    })
}

// calls the sqlToJSON() and setHashPassword().
sqlToJSON();
setHashPassword();

// starts the server and listens
app.listen (port, () =>{
    console.log(`Server started on port ${port}`);
    })