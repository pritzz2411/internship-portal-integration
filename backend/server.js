
const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Import internship routes
const internshipRoutes = require("./routes/internshipRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

// Connect API routes
app.use("/api/internships", internshipRoutes);
app.use("/api/applications", applicationRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Home route fallback
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
