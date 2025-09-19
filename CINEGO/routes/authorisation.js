// Imports express module
const express = require('express');
// Creates router instance
const router = express.Router();
// Imports the the custom sqlHandler module in controllers
const sqlController = require('../controllers/sqlHandler.js');
// User inputred data from the form in Authorisation.hbs is sent to the Authorisation function in the sqlHandler for processing
router.post('/Authorisation', sqlController.Authorisation);
// User inputted data from the form of movieAddition.hbs is sent to the movieAddition function in the sqlHandler for processing
router.post('/movieAddition', sqlController.movieAddition);
// exports the router so that we can use in other parts of application
module.exports = router;