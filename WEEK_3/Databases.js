//! Until now, we've been storing data in memory :
//? Bad for few reasons:
//TODO: 1. Data can't be dynamic, if u update in memory objects, the updates are lost if the process restarts
//TODO: 2. There are multiple servers in the real world

//! In real world, a basic architecture looks like this

// User hits the backend 
// Backend hits the database
// User doesn't have access to the database/can't talk to the DB

//! There are various types of databases 
//* Graph DBs
//* Vector DBs
//* SQL DBs 
//* NoSQL DBs -->> MongoDB
//? In each DB, It let's u create tables(collections)
//? In each table, it lets u dump JSON data 
//? It is schemaless
//? It scales well and its a decent choice for most use cases

//! How does the backend connect to the DB
//? Using libraries!
//* 1. Expresss lets u create an HTTP server
//* 2. Jsonwebtokens library lets u create jwts
//* 3. Mongoose lets u connect to ur DB