const mongoose = require("mongoose");

const gradeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  course: String,
  marks: Number,
});

module.exports = mongoose.model("Grade", gradeSchema);
