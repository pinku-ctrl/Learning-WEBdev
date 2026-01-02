const jwt = require("jsonwebtoken");

//decode, verify, generate

const value = {
    name: "pinkesh",
    accountNumber: 123123123
}

//jwt
//sign and not generate
// const token = jwt.sign(value, "secret");

//! This token has been generated using this secret, and hence this token can 
//! only ve verified usng this secret 

const token = jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoicGlua2VzaCIsImFjY291bnROdW1iZXIiOjEyMzEyMzEyMywiaWF0IjoxNzY2MjM1ODQ5fQ.TLpTUOKZG9YYrhszKS-JLRJ0w9dmJ1ThPSO7G2XVhG4", "secret")
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoicGlua2VzaCIsImFjY291bnROdW1iZXIiOjEyMzEyMzEyMywiaWF0IjoxNzY2MjM1ODQ5fQ.TLpTUOKZG9YYrhszKS-JLRJ0w9dmJ1ThPSO7G2XVhG4
console.log(token);