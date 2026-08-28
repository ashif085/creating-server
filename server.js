const { log } = require("console");
const express = require("express");
const path = require("path");

const app = express();
const PORT = 8000;
//in express have to path 1. relative path ex(./../) 
//                        2. absolute path ex (__dirname)
//builtin middleware;
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
    console.log(`Server runing at http://localhost:${PORT}`);
    
});
