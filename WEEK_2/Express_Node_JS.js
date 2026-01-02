//! Node JS and It's Runtime

//? ECMASCRIPT(update time to time)-->> it's a scripting language specification/documentation on which js is based. It tells how js should looklike(date, nos, objects, constructors)
//? and set some rules and guidlines(has many versions ES6/ES2015, ES2017) >> such as ES6 introduces arrow func classes and template literals
//? this defines JS standard( whoever is writing JS compiler / engine should support all this things)

//* JS:Implementation of ES and conforms it -->> Date, var, const, let, function
//* Beyond ES: JS includes additional features that are not part of the ES spec like Document Object Model(DOM) manipulation which is crucial for WEBdev 
//* but not defined by ES ( Eg. setTimout, fs.readFile (which are not part of JS but WEB APIs)-->> usecase high-->> browser intro it)

//TODO: Common JS Engines/ Compilers --->>> converts JS code into machine code (0's an 1's)
//* V8 -->>Used and dev by Google chrome / chromium -C ( some part of it is opensource) --->> dev by the chromium project for Google Chrome and Chromium
//* Written in C++ improves performance
//* SpiderMonkey -->> Used and dev by firefox - C + Rust

//! Node.js -->> written in cpp
//? way before no one can run js for backend on their own machine it's meant to be run on browser only(only backend languages such as java, golang etc..)
//? some smart people took out v8 engine and added some backend things like (readFile, HTTP servers) to create a new runtime to compete with other backend languages like java
//? JS is never meant to be run in the backend Eventually became very popular and is a popular choice of runtime on the backend 

//* BUN --> Other than a fact that js is single threaded, Node.js is slow (multiple reasons for it) some smart people said they wanted
//* to re-write the JS runtime for the backend and introduced Bun -->> faster runtime and Written in ZIG 

//!  What can u do with Node.js?
//* 1).Create clis 2).Create a video player 3).Create a game 4).Create a HTTP Server(mostly end goal)

//* What is an HTTP(Hyper text transfer Protocol)-->> protocol defined for machines to communicate and Specifically for websites,
//* it is the most common way for ur website's frontend to talk to it's backend

//* Backend-->> like for Eg. openai server is closed source model (run on their own servers-->> propriety code runs) and same like paytm..(where some request goes to and then responds)
//* Frontend-->> HTML/CSS/JS and react Backend-->> Rust, C++, Golang Node.js for backend code 

//! AND here comes the HTTP which let them communicate (95%)

//! HTTP SERVERS:

//? HTTP Servers that exposes (not meant to show code )the ML model to the world but it needs 
//? auth(one of n things that node.js let's u do it) whether u have the access or not.
//? some code that follows HTTP Protocol and is able to communicate with clients(browsers/mobile apps...)
//? Think of it to be the call app in ur phone which lets u communicate with ur friends.

//* Create HTTP server locally need public IP to access  it since it's not deployed yet but my friend on the same wifi can access it

//? HTTP Protocol : In the end, it's the client throwing some info at a server, Server doing something with that info, Server responding back with th final result.
//? like functions( locally) but they do it on servers Like called Remote procedure calls(calling function of other's machine(heavy) and access)

//* Think of it as func, where 
//* Arguments are something the client sends 
//* Rather than calling a function using its name, the client uses a URL
//* Rather than the function body, the server does something with the request 
//* Rather than the function returning a value, server responds with some data

//! HTTP Protocol :
//*  Things clients need to worry for sending a request(forget about HTTP server)

//? HTTP(client side or Browser)-->> 1. Protocol(HTTP/HTTPS('S' stands for secure)) 2. Address(URL/IP/PORTS) 3. Route 
//? 4. Headers Body Query Parameters 5. Method

//* Things server needs to worry about

//? 1. Response headers(used when u need to store cookies/tokens of login info)  2. Response body( Eg. response of google results) 3. status codes(200 or like 404 err code etc..ss)

//! Here is the how usually communication happpens

// TODO:    protocol url(domain_name)     Route(it's where or what u want to go or do once website is loaded as mentioned in the request)
        //* _____   _______________ ________________________
        //? https://chat.openai.com/backend-api/conversation -->> new conversation is going to load
        //? Headers- cookies(one of many headers)- 12a3@.... (some sort of auth info like ur logged in)-->> helps when u login once and it store token somewhere so u don't need to login again every 1s (sticky sessions)
        //? Body - what is 2 + 2 (usually in JSON)
        //? Method -POST ( like want to post some data or get the data)

//! Things that happen in ur browser after u fire this request (we will get to know hwo to fire request to backend server later)

//? 1. Browser parses the URL
//? 2. Does a DNS lookup (converts google.com to an IP)
//? 3. Establishes a connection to the IP(does handshake)

//* what is this DNS resolution 
//* URLs are just like contacts in ur phone 
//* In the end, they map to an IP
//* If u ever buy a URL of ur own, u will need to point it to the IP of ur server

//! Things that happen in the server after the request is received

// 1. You get the inputs (route,body,headers)
// 2. You do some logic on the input, calculate the output
// 3. You returns the output body, headers and the status code

//* Common Methods u can send to ur BE server
//* 1. GET  
//* 2. POST
//* 3. PUT
//* 4. DELETE
//? There are also handlers at the server to handle all this sorts of methods

//! Common status codes
//* 1. 200 -->> Everthing is ok
//* 2. 404 -->> Page/route not found
//* 3. 403 -->> Authentication issues
//* 4. 500 -->> Internal Server error
//* 5. 411 -->> inputs are correct

//! Request Methods:

//* 1. GET --->> when u want to get or asking some thing from the server
//* 2. POST --->> when u want to post something on instagram or server
//* 3. PUT  --->> want to get replaced/modified/update password of signup
//* 4. DELETE --->> want something to get deleted from the server



