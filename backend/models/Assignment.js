const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({
  title: String,
  filePath: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Assignment", assignmentSchema);
