const mysql = require("mysql2");
// import mysql from mysql2;
const bcrypt = require('bcryptjs');
const multer = require('multer');
const express = require("express")
const path = require("path");
const fs = require("fs");
const app = express();
var filename = "";


const db = mysql.createConnection({
    host: 'localhost', // Add your localhost
    user: 'root',   // Add your user
    // password: '5566', //change to your password
    database: 'cinego'  // Add the database that has the tables.
});

//the middleware to parse URL encoded data from form submissions
app.use(express.urlencoded({ extended: true }));

// connects to the database
db.connect ((error)=>{
    if(error){
        console.log(error)
    }
        else {
            console.log("MySql connected..")
        }
       
});

// exports Authorisation function to be used by Authorisation.hbs that will check that the password entered by the user is correct
exports.Authorisation = async(req, res) =>{
    // variable passwords is assigned to what the user inputted to be the password
    try{
        var password = req.body["password"];

        // if nothing was entered, Authorisation page is rendered again asking user to provide a password again
        if(!password){

            return res.status(400).render('Authorisation', {
            message: 'Please provide a password'});
        }
        
        // selects all values from the table authorised
        db.query('SELECT * FROM authorised;', async(error, results) =>{            
            
            // handles any errors
            if (error) {
                
                console.error('Database query error:', error);
                return res.status(500).render('Authorisation', {
                    message: 'Internal server error'
                });
            }

            // checks that the provided password matches the first value of password column within authorised
            // if they don't match, Authorisation page is shown again for the user to re enter the password
            // if they do match, user is granted access to the movieAddition page
            if(!results || !(await bcrypt.compare(password, results[0].password))) {
                res.redirect('/PasswordIncorrect');
              }
            
            else {
                res.redirect('/movieAddition')
              }
        
        })

    } catch (error) {
        console.log(error)
    }
};


// https://blog.logrocket.com/multer-nodejs-express-upload-file/
// We used multer library to manipulate image files and write them with 'fs' module.
const storage = multer.diskStorage({
    //Defining the destination directory to upload files
    destination: function (req, file, cb) {
        cb(null, 'public/Pictures/'); // Directory where files will be saved
    },
    filename: function (req, file, cb) {
        this.filename = file.originalname;
        cb(null, Date.now() + path.extname(file.originalname)); // Rename file to avoid conflicts
    }
});

const upload = multer({ storage: storage });

// function to be called after the new movies is inserted so that the JSON file updates with the latest movies to be displayed
const sqlToJSON = function() {
    
    
    db.query('SELECT * FROM movies', (err, result) => {
            if (err) throw err
    
    const filePath = path.join(__dirname, '../public/movies.json');
    const data = { movies: result}

    fs.writeFile(filePath, JSON.stringify(data, null, 2), err => {
        if (err) {throw err}
        console.log('Data added to movies.json');
    });
   

    });


};


// exports movieAddition function to be used by movieAddition.hbs
// will add movies to the database with the attributes defined by the user using the form
exports.movieAddition = [
    // (single => used because it's a single file being uploaded) This is where input type 'file' with name 'images' is called and file info is passed on to upload defined above on line 91 which also connects to 'storage' in line 80.
    upload.single('images'),

    (req,res) => {

        // acquires the new movie's attributes from the form to each be constant values that will be used for adding it to the database
        var ageRatingIcon= "";
        const{title, genre, language, ageRating, duration, director, cast, description} = req.body;
        
        // depending on what ageRating was picked, the corresponding image file is chosen for ageRatingIcon to display the icon
        if (ageRating == "PG"){
            ageRatingIcon = "/Pictures/PG.png";
        }else if(ageRating == "U"){
            ageRatingIcon= "/Pictures/U.png";
        }else if(ageRating == "12+"){
            ageRatingIcon= "/Pictures/12.png";
        }else if(ageRating == "PG-13"){
            ageRatingIcon= "/Pictures/PG13.png";
        }else if(ageRating == "15"){
            ageRatingIcon= "/Pictures/15.png";
        }else{
            ageRatingIcon= "/Pictures/eighteen.png";
        }

        // the image file's name will need '/' at the front of its string to represent a link to the actual image file from the folder
        const filename = "/Pictures/" + req.file.filename;

        var acc_genre = "";
        [genre].forEach(element => {
            acc_genre = acc_genre + " " + element;
        });

            // inserts all constants that the user entered in the form in their respective places wihtin the movies table
            // results in a new movie being added
            db.query("INSERT INTO movies VALUES(?, ?, ?, ?, ?, ?, ? ,?, ?, ?, ?);",[title, acc_genre, language, ageRating
                , ageRatingIcon, duration, director, cast, description, filename, "/seatselection"], 
             (err, result)=>{
                if (err) throw err;
                
            });

            // after the movie is added, movies.json needs to be updated therefore this function is called
            // once movies.json is updated, the view movies page will also be updated displaying all the movies including the newly added one
            sqlToJSON();

            // redirects to the home page (root) once whole the process successfully comepletes
            res.redirect("/");
    }
];

