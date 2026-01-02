// Example--> Hospital(covid)
// --> Before u reach the doctor:
// 1. ur adhar/insurrance info is taken. Only if u have he insurrance u proceed
// 2. Blood test is done, only if no STD does use proceed
// 3. BP is checked, only if BP is reasonable user proceeds

// If the req goes it goes to the *PORT* then *Callback queue* then proceeed to *JS Thread*(contains all this)

// Questions--> How do u do --> Prechecks 
// 1. Auth checks ? (Does this user have funds to visit the doctor)
// 2. Ensure input by the user is valid (BP/blood tests)

// ** Middlewares->> Answer
// --> User needs to send the kidneyId as the query param which should be a number from 1-2(humans only have 2 kidneys)
// --> User should send a username and password in *Headers*

const express = require("express");

const app = express();

app.get("/health-checkup", function(req, res) {
    const username = req.headers.username;
    const password = req.headers.password;
    const kidneyId = req.query.kidneyId;

    if(!(username === "pinkesh" && password === "padd")) {
        res.status(400).json({"msg": "Something up with your inputs"})
        return
    }

    if(kidneyId != 1 && kidneyId != 2) {
        res.status(400).json({"msg": "Something up with your inputs"})
        return
    }
    //do something with kidney here
    res.json({
        msg: "Your kidney is fine!"
    })

});

app.listen(3000);


// here if I want to define another route called replacement which is post--> ugly solution 
// --> which i need to repeat the logic of auth there also so it is DRY

//Here we can define functions for all but again there is DRY


function userMiddleware(req, res, next) {
    if(username != 'pinkesh' && password != 'padd') {
        res.status(403).json({
            msg: "Incorrect inputs"
        });
    }else {
        next();
    }
};

function kidneyMiddleware(req, res, next) {
    if(kidneyId != 1 && kidneyId != 2) {
        res.status(403).json({
            msg: "Incorrect inputs"
        });
    }else {
        next();
    }
};

app.get('/health-checkup', userMiddleware, kidneyMideelware, function(req, res) {
    //do something with kidney here
    res.send("Your heart is healthy");
});

app.get('/kidney-check', userMiddleware, kidneyMideelware, function(req, res) {
    //do something with kidney here
    res.send("Your heart is healthy");
});

app.get('/heart-check', userMiddleware, function(req, res) {
    //do something with user here
    res.send("Your heart is healthy");
});

//But above we need to know how the control reaches from one middleware used in the get, post req etc.

//we can have as many func as possible in HTTP Route with arguments not only req and res but we can give next()

app.get('/health-checkup',function(req, res){
    console.log("hi from req1");
}, function(req, res) {
    console.log("hi from req2");;
});

//here when i run this since there is no res.send so the req is hung and then whatever is the func next to the route 
// will execute 

//we have another parameter in the func with req and res which is next() --> this is func checks if the things are fine then it will call 
// the next function if then next() called again this process goes on until the last we don't need next in the last function.--> we 
// can do the res.send there and all in the last func

app.get('/health-checkup',function(req, res, next){
    console.log("hi from req1");
    next();
}, function(req, res, next) {
    console.log("hi from req2");
    next();
}, function(req, res) {
    console.log("hi from req3");
    res.send("Everything is fine");
});

// here since all the prechecks are done so output will be all req1, req2, req3 and sent Everything is fine since there we have 
// next() function to check and forward but if we haven't used above it will run the first func only it will encounter first
// But remember we can't respond twice or more to the server it will throw an error
// Ddos protection and ratelimiter

//usecases of middlewares**

const express = require("express")

const app = express();

let numberOfRequests = 0;
function calculateRequests(req, res, next) {
    numberOfRequests++;
    console.log(numberOfRequests);
    next();
};

app.get("/health-checkup", calculateRequests, function(req, res){

});

app.get("/health-checkup2", calculateRequests, function(req, res){
    
});

app.listen(3000);

//here the thing can also be calculated:
const express = require("express")

const app = express();

let numberOfRequests = 0;
function calculateRequests(req, res) {
    numberOfRequests++;
    console.log(numberOfRequests);
};

app.get("/health-checkup", calculateRequests);

app.get("/health-checkup2", calculateRequests);

app.listen(3000);

//but here if we need to perform other functions after so we need this (next)

// middleware --> app.use

const app = express();
app.use(express.json());
//or
app.use(calculateRequests);//--> if we use this then this middleware is used in the all the requests and no need to define each time

const express = require("express");

const app = express();

app.use(express.json());

app.post("/health-checkup", function(req, res){
     //kidneys = {1, 2}
    const kidneys = req.body.kidneys;
    const kidneyLength = kidneys.length;

    res.send("you have " + kidneyLength + " kidneys")
});

//global catches --> this is another type of middleware which is at last if something happens to inputs then it will show error
//something like this and not the gibberish
//this gives the user a better error message and also known as error handling middleware

app.use(function(err, req, res, next) {
    errorCount++;
    res.json({
        msg : "Sorry something is with ur server";
    })
})

app.listen(3000);

//here above we can also make them async funcs and all using await syntax or fetch .then() and all

