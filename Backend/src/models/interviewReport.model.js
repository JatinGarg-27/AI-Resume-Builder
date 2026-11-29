const mongoose = require('mongoose');


const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, {
    _id: false
})

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [ true, "Technical question is required" ]
    },
    intention: {
        type: String,
        required: [ true, "Intention is required" ]
    },
    answer: {
        type: String,
        required: [ true, "Answer is required" ]
    }
}, {
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [ true, "Skill is required" ]
    },
    severity: {
        type: String,
        enum: [ "low", "medium", "high" ],
        required: [ true, "Severity is required" ]
    }
}, {
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [ true, "Day is required" ]
    },
    focus: {
        type: String,
        required: [ true, "Focus is required" ]
    },
    tasks: [ {
        type: String,
        required: [ true, "Task is required" ]
    } ]
})

const resumeLinkSchema = new mongoose.Schema({
    text: {
        type: String,
        default: ""
    },
    url: {
        type: String,
        required: [ true, "Link url is required" ]
    }
}, {
    _id: false
})

const chunkSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [ true, "Chunk text is required" ]
    },
    type: {
        type: String,
        enum: [ "resume", "technicalQuestion", "behavioralQuestion", "skillGap", "preparationPlan" ],
        required: [ true, "Chunk type is required" ]
    },
    embedding: {
        type: [ Number ],
        required: [ true, "Chunk embedding is required" ]
    }
}, {
    _id: false
})

const chatMessageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: [ "user", "model" ],
        required: [ true, "Chat message role is required" ]
    },
    message: {
        type: String,
        required: [ true, "Chat message text is required" ]
    }
}, {
    timestamps: true
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [ true, "Job description is required" ]
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    resumeLinks: {
        type: [ resumeLinkSchema ],
        default: []
    },
    resumePageCount: {
        type: Number,
        min: 1
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions: [ technicalQuestionSchema ],
    behavioralQuestions: [ behavioralQuestionSchema ],
    skillGaps: [ skillGapSchema ],
    preparationPlan: [ preparationPlanSchema ],
    chunks: [ chunkSchema ],
    chatHistory: [ chatMessageSchema ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        required: [ true, "Job title is required" ]
    }
}, {
    timestamps: true
})


const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = interviewReportModel;  