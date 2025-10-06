//* imp command to not save each time and just update itself-->> npx nodemon hospital.js

//! Assignment : Let's create a memory hospital 
//* You need to create 4 routes (4 things that the hospital can do)
//? GET -user can check how many kidneys they have and their health
//? POST -User can add new kidney
//? PUT -User can replace a kidney,make it healthy
//? DELETE -User can remove a kidney

//! what should happen if they try to delete when there are no kidneys
//! what should happen if they try to make a kidney healthy when all are already healthy

const express = require("express")

const app = express();

const users = [{
        name: "Zebra",
        kidneys: [{
                healthy : false
        }]
}];

//? input to be get using  query params
app.get("/", function(req, res) {
    //write logic
    const johnkidneys = users[0].kidneys;
    //* HERE WE CAN USE FILTERS
    const numberOfKidneys = johnkidneys.length;
    let numberOfHealthyKidneys = 0;
    for(let i=0; i < johnkidneys.length; ++i) {
        if(johnkidneys[i].healthy)
            numberOfHealthyKidneys++;
    }
    const numberOfUnhealthyKidneys = numberOfKidneys - numberOfHealthyKidneys;
    res.json({
        numberOfKidneys,
        numberOfHealthyKidneys,
        numberOfUnhealthyKidneys
    })
})

//! here we generally take input in body itself
app.use(express.json());
app.post("/",function(req, res) {
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy : isHealthy
    })
    res.json({
        msg : "Done!"
    })
})

app.put("/", function(req, res) {
    if(isthereanykidneys()) {
        for(let i = 0; i < users[0].kidneys.length; ++i) {
            users[0].kidneys[i].healthy = true;
        }
        res.json({});//? tell user ki okk
   }else {
        res.status(411).json({
            msg : "There are no bad kidneys"
        })
   }
})

//removing all unhealthy kidneys
app.delete("/", function(req, res) {
    //* u should return 411 status code when wrong input
    //* only if atleast one unhealthy kidney is there do this, else return 411

    if(isthereanykidneys()) {
        const newkidneys = [];
        for(let i = 0; i < users[0].kidneys.length; ++i) {
            if(users[0].kidneys[i].healthy){
                newkidneys.push({
                    healthy : true
                })
            }
        }
        users[0].kidneys = newkidneys;
        res.json({ msg : "Done!" });
    }else{
        res.status(411).json({
            msg : "you have no bad kidneys!!"
        })
    }
    //? tell user ki okk
})

function isthereanykidneys() {
    let atleatOneHealthyKidney = false;
    for(let i = 0; i < users[0].kidneys.length; ++i) {
        if(!users[0].kidneys[i].healthy){
           atleatOneHealthyKidney = true;
        }
        return atleatOneHealthyKidney;
    }
}
app.listen(3000)