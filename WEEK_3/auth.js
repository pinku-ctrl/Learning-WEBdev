// Authentication--> As u can tell by now, anyone can send req to ur backend 
// they can just go to postman and send a req
// How do u ensure that this user has access to a certain resource?

// Dumb way--> Ask user to send username and password in all req as headers

// Slightly better way-->
// 1. Give the user back a token on signup/signin   
// 2. Ask the user to send back the token in all future req
// 3. When the user logs out, ask the user to forget the token (or revoke it from the backend)

// That token will be stored in the local storage(browser) since login details can't be stored in it.