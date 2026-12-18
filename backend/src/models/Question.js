const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    topic: {
        type: String,
        required: true
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        required: true
    },

    options: {
        type: [String],
        required: true
    },

    correctAnswer: {
        type: String,
        required: true
    },

    referenceExplanation: {
        type: String,
        required: true
    },

    keyConcepts: {
        type: [String],
        required: true
    },

    misconceptions: {
        type: [String],
        default: []
    }

}, {
    timestamps: true
});

const Question = mongoose.model("Question", questionSchema);

module.exports = Question;