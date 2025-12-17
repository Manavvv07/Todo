const express = require("express")
const app = express();

function userMiddleware(req, res, next){
    if(username !== "harkirat" || password !== "pass"){
        res.status(400).json({ message: "Wrong inputs" })
    } else {
    next();
    }
}

function kidneyMiddleware(req, res, next){
    if(kidneyId !== 1 && kidneyId !== 2){
        //logic
        res.json({ message: "Wrong inputs"})
    }
    next();
}

app.get("/health-checkup", userMiddleware, kidneyMiddleware, function(req, res) {
    const kidneyId = req.query.kidneyId;
    const username = req.headers.username;
    const password = req.headers.password;

    res.json({message: "Your kidneys are fine" })    
});

app.listen(3000, () => console.log("server running on 3000"))
