// main task of this file to start the server

const  app = require("./src/app");

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
//  callback function will be executed when the server starts