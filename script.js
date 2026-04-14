const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(require("cors")());

let issues = [];

app.post("/report", (req, res) => {
    const data = req.body;

    issues.push({
        ...data,
        status: "Pending"
    });

    console.log("New Issue:", data);

    res.json({ message: "Issue received" });
});

app.get("/issues", (req, res) => {
    res.json(issues);
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});