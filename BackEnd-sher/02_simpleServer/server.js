const express = require('express');

const app = express(); // server instance is created and assigned to app

const PORT = 3000; // let's assume a virtual place where our server will be running

// req => "Any data that will comes from frontend will only be accessed via req"
// res => After writing logics, "to send any data as response to the request", we use res

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.get("/about", (req,res) => {
    res.send("About Page")
})

app.listen(PORT) // .listen() method is used to start a server and 3000 is port number and another is callback function that this method will accept
