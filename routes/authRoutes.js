const express = require("express");
const router = express.Router();
const User = require("../models/User");


// REGISTER
router.post("/register", async (req, res) => {

    try {

        const { email, password } = req.body;

        // check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.send("User already exists. Try logging in.");

        }

        // create new user
        const newUser = new User({

            email,
            password

        });

        await newUser.save();

        // after register go to login page
        res.redirect("/login");

    } catch (error) {

        res.send(error.message);

    }

});




// LOGIN
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.send("User not found");

        }

        if (user.password !== password) {

            return res.send("Incorrect password");

        }

        // create session
        req.session.userId = user._id;

        req.session.email = user.email;

        // redirect to dashboard route
        res.redirect("/users/dashboard");

    } catch (error) {

        res.send(error.message);

    }

});




// LOGOUT
router.get("/logout", (req, res) => {

    req.session.destroy((err) => {

        if (err) {

            return res.send("Logout failed");

        }

        // remove cookie
        res.clearCookie("connect.sid");

        // go back to login page
        res.redirect("/login");

    });

});


module.exports = router;