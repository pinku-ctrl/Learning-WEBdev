const express = require("express");

const app = express();

const z = require("zod");

app.use(express.json());
//if this is an array of numbers with atleast 1 input, returns true, else return false
function validateInput(obj) {
//    const schema = z.array(zod.number())
      const schema = z.object({
        email: z.string().email(),
        password: z.string().min(8),
      })

      const response = schema.safeParse(obj);
      console.log(response);
}

// validateInput([1, 2, 3]); --> throws an err

// validateInput({
//     email: "pinkesh@gmail.com",
//     password: "12345524"
// })

app.post("/login", function(req, res) {
    const response = validateInput(req.body.obj)
    if(!response.success) {
        res.json({
            msg: "Your inputs are invalid"
        })
        return;
    }
    else{
        response
    }
})

app.listen(3000)