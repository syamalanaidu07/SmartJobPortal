const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Test API
app.get("/", (req, res) => {
    res.json({
        message: "Smart Job Portal Backend is running!"
    });
});

// Register API
app.post("/api/register", (req, res) => {
    const { fullName, email, username, password, role } = req.body;

    if (!fullName || !email || !username || !password || !role) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    res.status(201).json({
        message: "Registration successful!",
        user: {
            fullName,
            email,
            username,
            role
        }
    });
});

// Login API
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    res.status(200).json({
        message: "Login successful!",
        user: {
            email
        }
    });
});

// Student Profile API
app.post("/api/profile", (req, res) => {
    const profile = req.body;

    if (!profile.email || !profile.fullName) {
        return res.status(400).json({
            message: "Email and full name are required."
        });
    }

    res.status(200).json({
        message: "Profile saved successfully!",
        profile: profile
    });
});

// Get Profile API
app.get("/api/profile/:email", (req, res) => {
    const email = req.params.email;

    res.status(200).json({
        message: "Profile fetched successfully!",
        profile: {
            email: email,
            fullName: "Test Student",
            phone: "9876543210",
            location: "Hyderabad",
            college: "ABC College",
            degree: "B.Tech",
            skills: "Java, React, Python"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Demo backend running on http://localhost:${PORT}`);
});