//npx nodemon index.js
const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const port = process.env.PORT || 3000//listening on port 3000

app.use(bodyParser.json())
//* fs.readFile("poath", "utf-7", ())
//* app.get('/', function(req, res) {
//*   res.send('Hello World!')
//* })

//? app.get("/route-handlers", (req, res) => { 
  //? res.send("Hello World!")
  //?req --> request which contains headers body query parameters and all
  //?do some machine learning model
//?   res.json({
//?     name :"Pinkesh",
//?     age : 21
//?   })
//? })

//TODO: These are get requests
//! app.get('/', function(req, res) {
//!   res.send('Hello World!')
//! })

//! app.get('/', function(req, res) {
//! res.send('<b>hello world</b>')
//! })

//! app.get('/conversations', function(req, res) {
//! res.send('<b>hello world</b>')
//! })

// app.post('/backend-api/conversation/', function(req, res) {
//     run a machine learning model
//   res.send('Hello World!')
// })

//TODO: This is post request


// app.post('/conversations', (req, res) => {
//   res.send('<b> Hi There </b>')
// })

//?middlewares must come before routes in order for parsing

// //! app.use(express.urlencoded({ extended: true }));//for form data
// app.use(express.json()); //? for parsing application/json since express only takes other things into account and not spec. body 
// //TODO: Here we can also uses body-parser
// app.post('/conversations', (req, res) => {
//   // console.log(req.headers["authorization"])//check what is the input client has given 
//     //  console.log(req.headers)
//   console.log(req.body)//!print undefined since express is not able to parse it properly(middleware)
//   res.send({
//     msg: "2 + 2 = 4"//This actually give a json
//   })
// })

app.post('/backend-api/conversation', (req, res)=> {
    const message = req.body.message;//here we can also have query parameter
    console.log(message);
    //machine learning thingy
    res.json({
      output: "2 + 2 = 4"
    })
})

app.listen(port, function() {//This port helps my HTTP server find on which port i need to run if we have other ports busy
  console.log(`Example app listening on port ${port}`)
})

//!TASKS
//create a simple http server using c from scratch
//create a todo app where u can store data in a file 
//create a rust/golang/java http server
