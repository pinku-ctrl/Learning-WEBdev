//How can u do better input validation 
// if(kidneyId != 1 && kidneyId != 2) {
//  return false;
//}

// This is very hard to scale What if u expect a complicated input??
// This is where zod comes into the picture --> this a library we need to import in order to check for the correct inputs
// and rest it will take care of all sorts of wrong input
const express = require("express");

const zod = require("zod");

const app = express();

const schema = zod.array(zod.number());

//Eg {
//      email : string => email --> @, .com
//      password : atleast 8 letters
//      country : "IN" , "US"
//   }

// const schema = zod.object({
//     email: zod.string(),
//     password: zod.string(),
//     country: zod.literal("IN").or(z.literal("US"))// ->> can be very complex like .something and so on
//     kidneys: zod.array(zod.number);
// })



app.use(express.json());

app.post("/health-checkup", function(req, res){
     //kidneys = {1, 2}
    const kidneys = req.body.kidneys;
    const response = schema.safeParse(kidneys);

    // res.send({
    //     response
    // })
    
    // more descriptive way if throws an error
    if(!response.success) {
        res.status(411).json({
            msg : "input is invalid"
        })
    }else{
        res.send({
            response
        })
    }
});

app.listen(3000);
