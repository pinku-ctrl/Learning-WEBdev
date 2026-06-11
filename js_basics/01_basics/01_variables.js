const accountId = 144553
let accountEmail = "pinkesh@gmail.com"
var accountPassword = "12345"
accountCity = "Gwalior" 

// accountId = 2//* const can't be modified

/* Prefer not to use `var` bcoz of the issue in block scope and functional scope */
accountEmail = "pv@pv.com"
accountPassword = "2313113"
accountCity = "Bengaluru"

let accoutName;//* undefined
// console.log(acccountId);
console.table([accountEmail, accountPassword, accountCity, accountId, accoutName]);//* used to display many inputs

