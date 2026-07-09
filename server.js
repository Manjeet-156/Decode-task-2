const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Dummy Database
let users = [
    {
        id: 1,
        name: "Manjeet",
        email: "manjeet@example.com"
    }
];

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 DecodeLabs Project 2 Backend Running Successfully");
});

// GET API
app.get("/api/users", (req, res) => {
    res.status(200).json({
        success: true,
        users
    });
});

// POST API
app.post("/api/users", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and Email are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User Added Successfully",
        user: newUser
    });

});

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Server Start
app.listen(PORT, () => {
    console.log(`✅ Server Running on http://localhost:${PORT}`);
});