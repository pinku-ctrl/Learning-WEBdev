const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const { Admin } = require("../db/index.js")
const { Course } = require("../db/index.js")
const { User } = require("../db/index.js")
const router = Router();
const {JWT_SECRET} = require("../config.js")

const jwt = require("jsonwebtoken");
// Admin Routes
router.post('/signup', async (req, res) => {
    // Implement admin signup logic
    const username = req.body.username;
    const password = req.body.password;

    //check if the user with this username already exists
    await Admin.create({
        username: username,
        password: password
    })
    res.json({
        message: 'Admin created successfully'
    })
    //or
    // .then(function() {
    //     res.json({
    //         message: 'Admin created successfully'
    //     })
    // })
    // .catch(function() {
    //     res.json({
    //         message: 'Admin not created'
    //     })
    // })
});

router.post("/signin", async (req, res) => {
    ///implement admin signin logic
    const username = req.body.username;
    const password = req.body.password;

    const user = await User.find({
        username,
        password 
    })

    if(user) {
        const token = jwt.sign({
           username
        },JWT_SECRET);
        res.json({
            token
        })
    } else {
        res.status(411).json({
            message: "You entered wrong username or password"
        })
    }
})
router.post('/courses', adminMiddleware, async (req, res) => {
    // Implement course creation logic
    const title = req.body.title;
    const description = req.body.description;
    const imagelink = req.body.imagelink;
    const price = req.body.price;
    //zod used here 
    const newCourse = await Course.create({
        title: title,
        description: description,
        price:100,
        imagelink: imagelink,
    })
    console.log(newCourse);
    res.json({
        message: 'Course created successfully',
        courseId: newCourse.id
    })
});

router.get('/courses', adminMiddleware, async (req, res) => {
    // Implement fetching all courses logic
    const response = await Course.find({});

    res.json({
        courses: response
    })
});

module.exports = router;