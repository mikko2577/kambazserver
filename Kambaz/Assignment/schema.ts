import mongoose from "mongoose";
const assignmentSchema = new mongoose.Schema({
  _id: String,
  title: String,
  course: { type: String, ref: "CourseModel" },
  description: String,
  points: Number,
  // kept as "YYYY-MM-DD" strings, the same format as assignments.json
  due: String,
  available: String,
},
{ collection: "assignments" });
export default assignmentSchema;
