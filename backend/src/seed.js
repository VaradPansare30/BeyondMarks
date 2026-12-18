
const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "../.env")
});

const questions = require("./data/questions");
const Question = require("./models/Question");

const seedQuestions = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected!");

        await Question.deleteMany({});
        await Question.insertMany(questions);

        console.log(`${questions.length} questions inserted successfully!`);
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedQuestions();