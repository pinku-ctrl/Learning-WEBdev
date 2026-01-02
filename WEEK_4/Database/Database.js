//! Database usually allow access to 4 primitives:
//* 1. Create Data
//* 2. Read Data
//* 3. Update Data
//* 4. Delete Data
//* "CRUD"

//? Let's see the API for the mongoose library
//* Eventually, we'll be using prisma(which is the industry standard way of doing this)

//* In mongoose, first u have to define the schema
//* This sounds counter intuitive since mongodb is schemaless?
//* That is true, but mongoose makes u define schema for things like autocompletions/
//* validating data before it goes in the DB to make sure u're doing things right 
//* Schemaless DBs can be very dangerous, using schemas in mongo makes it slightly less
//* Dangerous 

//* In mongoDB i can create nested objects in the DB
//* But many SQL DB's can't let u make them it is psbl but very tricky way to do it

//! Defining Schema:
const UserSchema = new mongoose.Schema({
   email: String, 
   password: String,
   purchasedCoursed: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
   }]
});

const CourseSchema = new mongoose.Schema({
    title: String, 
    price: 5999
})

const User = mongoose.model('User',UserSchema);
const Course = mongoose.model('Course',CourseSchema);

//* Create
User.create({
    username: req.body.username,
    password: req.body.password
})

//* Read
User.findById("1");
User.findOne({
    username: "pinkesh@gmail.com"
})
User.find({
    username: "pinkesh@gmail.com"
})

//* Update

User.updateOne(
    { "id": "1" },
    { $push: { purchasedCourses: courseId} }
)

User.updateOne({
    id: "1"
}, {
    password: "newPassword"
})

User.update({}, {
    premium:true
})

//* Delete

User.deleteMany({})

User.deleteOne({
    username: "pinkesh@gmail.com"
})

//! 3 Jargons to know in Database
//* 1. Cluster
//* 2. Database
//* 3. Table