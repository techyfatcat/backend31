const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");


// Home page (form)
router.get("/", (req, res) => {

    res.render("index");

});


// Submit feedback
router.post("/submit", async (req, res) => {

    try {

        const { name, message } = req.body;

        const newFeedback = new Feedback({
            name,
            message
        });

        await newFeedback.save();

        res.redirect("/feedbacks");

    } catch (error) {

        res.send("Error saving feedback");

    }

});


// Show all feedbacks
router.get("/feedbacks", async (req, res) => {

    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    res.render("feedbacks", { feedbacks });

});


module.exports = router;