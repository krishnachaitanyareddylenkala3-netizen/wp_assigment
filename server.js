const express = require("express");
const app = express();
const PORT = 3000;
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

let topics = [];
let users = [
  { email: "student@mail.com", password: "1234" } // Default user
]; // In-memory user storage for session

try {
  const data = fs.readFileSync(__dirname + "/topics.json", "utf8");
  topics = JSON.parse(data);
  console.log("Loaded " + topics.length + " topics");
} catch (err) {
  console.error("Error loading topics.json:", err);
  topics = [];
}

// GET ALL TOPICS
app.get("/topics", (req, res) => {
  res.json(topics);
});

// SIGNUP ENDPOINT
app.post("/signup", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Email and password required" });
  }

  const exists = users.find(u => u.email === email);

  if (exists) {
    return res.json({ success: false, message: "User already exists" });
  }

  users.push({ email, password });
  res.json({ success: true });
});

// LOGIN ENDPOINT
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ success: false, message: "Email and password required" });
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({ success: true });
  } else {
    res.json({ success: false, message: "Invalid email or password" });
  }
});

// GET SINGLE TOPIC (API - JSON ONLY)
app.get("/api/topic/:id", (req, res) => {
  const topic = topics.find(t => t.id == req.params.id);

  if (!topic) return res.status(404).json({ error: "Not found" });

  res.json(topic);
});

// GET TOPIC PAGE (HTML PAGE)
app.get("/topic/:id", (req, res) => {
  res.sendFile(__dirname + "/topic.html");
});

// GET SUBMIT PAGE
app.get("/submit", (req, res) => {
  res.sendFile(__dirname + "/submit.html");
});

// GET ABOUT PAGE
app.get("/about", (req, res) => {
  res.sendFile(__dirname + "/about.html");
});

// SUBMIT SOLUTION ENDPOINT
app.post("/submit", (req, res) => {
  try {
    const submission = {
      topicId: req.body.topicId,
      subtopic: req.body.subtopic,
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone,
      institution: req.body.institution,
      qualifications: req.body.qualifications,
      solution: req.body.solution,
      timestamp: new Date().toISOString()
    };

    console.log("New submission received:", submission);

    // In a real app, save to database
    // For now, just return success

    res.json({ success: true, message: "Submission received successfully" });
  } catch (error) {
    console.error("Submission error:", error);
    res.status(500).json({ success: false, message: "Submission failed" });
  }
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000");
});