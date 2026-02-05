const express = require("express");
const path = require("node:path");

const app = express();
const PORT = 3000;

const accessPath = path.join(__dirname, "public")
app.use(express.static(accessPath));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
    res.render("index", {
        title : "Home Page",
        message : "Updated One",
        animals : ["cat", "dog", "cow"]
     })
})

app.get("/about", (req, res) => {
    res.render("about", {
        title : "Reusable Templates",
        heading: "Reusable in Views"
    })
})


app.listen(PORT, () => {
    console.log(`Server running on the Port : ${PORT}`)
})