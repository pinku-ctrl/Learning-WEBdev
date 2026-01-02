const express = require("express");

const app = express();

const mongoose = require("mongoose");

app.use(express.json());

//! Here we have a connection string with last /DB name
mongoose.connect("mongodb+srv://admin:pinkesh@cluster0.d4bccqw.mongodb.net/user_app")

const User = mongoose.model("Users", { name: String, email: String, password: String });

// const user = new User({
//      name: "Pinkesh Verma", 
//      email: "pinkesh@gmail.com",
//      password: "232554"
// });

app.post("/signup", async function(req, res) {
     const name = req.body.name;
     const username = req.body.username;
     const password = req.body.password;
     
     //! CRUD--> create update read delete
     const existingUser = await User.findOne({ email: username});
     if(existingUser) {
          return res.status(403).send("Username already exists");
     }
     const user = new User({
     name: name, 
     email: username,
     password: password
     });

     user.save();

     res.json({
          msg: "User created successfully"
     })
})

app.listen(3000);