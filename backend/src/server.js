const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Register assessment routes
const assessmentRoutes = require("./routes/assessmentRoutes");
app.use("/api/assessment", assessmentRoutes);

// Health-check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        server: "running",
        message: "Backend is working successfully"
    });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });