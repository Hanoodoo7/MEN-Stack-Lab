const dotenv = require("dotenv"); 
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const path = require('path');
const methodOverride = require("method-override");
const morgan = require("morgan");

// MIDDLEWARE
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

// DATABASE CONNECTION
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
});

// ROUTES/CONTROLLERS
const gamesController = require("./controllers/gameController");
app.use("/games", gamesController);



// TEST ROUTE
app.get('/test', (req, res) => {
    res.render('index.ejs');
});



app.listen(3000, () => {
    console.log('Listening on port 3000');
});