
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const db = require("./database/db");

const internshipRoutes = require("./routes/internshipRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const { requestId } = require("./middleware/request-id");
const { createLogger, requestLogger } = require("./middleware/logger");
const { healthRouter } = require("./health");

const logger = createLogger();

app.disable("x-powered-by");

app.use(requestId());
app.use(requestLogger(logger));
app.use(express.json({ limit: "20kb" }));

// Health and readiness checks
app.use("/api", healthRouter(db));

// API routes
app.use("/api/internships", internshipRoutes);
app.use("/api/applications", applicationRoutes);

// Frontend
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Central error handler
app.use((err, req, res, next) => {
    logger.error("request_error", {
        request_id: req.id,
        error: err.message
    });

    res.status(err.status || 500).json({
        success: false,
        message: "Something went wrong. Please try again."
    });
});

app.listen(PORT, () => {
    logger.info("server_started", {
        port: PORT
    });
});
