const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const feedbackRoutes = require("./routes/feedbackRoutes");


// load env variables
dotenv.config();

// connect database
connectDB();


const app = express();


// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());


// view engine (SSR)
app.set("view engine", "ejs");


// routes
app.use("/", feedbackRoutes);


// server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
    console.log(`Server running on port ${PORT}`)
);