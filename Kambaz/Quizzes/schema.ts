import mongoose from "mongoose";
const questionSchema = new mongoose.Schema({
  _id: String,
  qtitle: { type: String, default: "Question" },
  qtype: { type: String, default: "Multiple Choice" },
  qscore: { type: Number, default: 1 },
  qdescription: String,
  qanswers: [String],
  qcorrect: String,
  qcorrectAnswers: [String],
});

const quizSchema = new mongoose.Schema(

  {
    _id: String,
    course: String,
    quizName: { type: String, default: "Unnamed Quiz" },
    instructions: { type: String, default: "" },
    quizType: { type: String, default: "Graded Quiz" },
    assignmentGroup: { type: String, default: "Quizzes" },
    totalScore: { type: Number, default: 0 },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Boolean, default: true },
    quizTime: { type: Number, default: 20 },
    allowMultiple: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: { type: String, default: "Immediately" },
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webCamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    quizDue: Date,
    available: Date,
    until: Date,
    published: { type: Boolean, default: false },
    questions: [questionSchema],
  },
  {
    collection: "quizzes"
  }
);

export default quizSchema;