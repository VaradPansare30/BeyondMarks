const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
    {
        assessmentToken: {
            type: String,
            required: true,
            unique: true,
        },

        status: {
            type: String,
            enum: ["in-progress", "completed"],
            default: "in-progress",
        },

        questionIds: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "Question",
            required: true,
        },

        answers: [
            {
                questionId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Question",
                    required: true,
                },
                selectedOption: {
                    type: String,
                    default: "",
                },
                explanation: {
                    type: String,
                    default: "",
                },
            },
        ],

        result: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },

        expiresAt: {
            type: Date,
            required: true,
        },
    },
    { timestamps: true }
);

// Automatically remove expired assessment sessions.
submissionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

const Submission = mongoose.model("Submission", submissionSchema);

module.exports = Submission;