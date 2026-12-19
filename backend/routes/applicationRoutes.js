
const express = require("express");
const router = express.Router();

const {
    submitApplication
} = require("../controllers/applicationController");

// Submit an internship application
router.post("/", submitApplication);

module.exports = router;
