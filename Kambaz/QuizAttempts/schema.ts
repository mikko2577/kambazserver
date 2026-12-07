import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: String,
    answer: String,
    isCorrect: Boolean,
    pointsEarned: Number,
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: String,
    student: String,

    attemptNumber: {
      type: Number,
      default: 1,
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    submittedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      default: "in-progress",
    },

    answers: [answerSchema],

    score: {
      type: Number,
      default: 0,
    },

    totalScore: {
      type: Number,
      default: 0,
    },

    timeSpent: {
      type: Number,
      default: 0,
    },
  },
  { collection: "quizattempts" }
);

export default attemptSchema;



