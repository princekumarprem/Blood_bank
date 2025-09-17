const express = require("express");
//  Rest Object......
const app = express();

//routes
//1 testr route
app.use("/api/v1/test", require("./routes/testRoutes"));

// PORT
const PORT= 8080;

// LISTEN
app.listen(PORT, () =>{
    console.log("node server running");
});