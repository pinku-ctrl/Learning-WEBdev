const express = require("express");

const app = express();

let startTime = new Date().getTime();
function avgTime(req, req, next){
   let endTime = new Date().getTime();
   let duration
   console.log(endTime - startTime);
}

app.get("/backend", avgTime, function(req, res){
   
});

app.listen(3000);