const express = require("express");
const multer = require("multer");
const Assignment = require("../models/Assignment");
const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  const { title, uploadedBy } = req.body;
  const newAssign = new Assignment({ title, uploadedBy, filePath: req.file.path });
  await newAssign.save();
  res.json({ message: "File uploaded!" });
});

router.get("/", async (req, res) => {
  const files = await Assignment.find().populate("uploadedBy");
  res.json(files);
});

module.exports = router;
