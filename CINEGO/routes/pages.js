// loads express module and utilises a router to help with routing to different pages of the file
const express = require('express');
const router = express.Router();

// route handler for get requests to the root path '/'
// if it is at the root path, home page is rendered
router.get('/', (req , res)=>{
    res.render('home');    
});

// booking page is rendered
router.get('/booking', (req , res)=>{
    res.render('booking');    
});

// confirmation pages is rendered
router.get('/confirmation', (req , res)=>{
    res.render('confirmation');    
});

// seat selection page is rendered
router.get('/seatselection', (req , res)=>{
    res.render('seatselection');    
});

// view movies page is rendered
router.get('/viewmovies', (req , res)=>{
    res.render('viewmovies');    
});

router.get('/Authorisation', (req , res)=>{
    res.render('Authorisation');    
});

router.get('/PasswordIncorrect', (req , res)=>{
    res.render('PasswordIncorrect');    
});

router.get('/movieAddition', (req , res)=>{
    res.render('movieAddition');    
});

// exports router to be used by index.js so that it can access the pages
module.exports = router;