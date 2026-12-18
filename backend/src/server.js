
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Basic health-check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        server: "running",
        message: "Backend is working successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
