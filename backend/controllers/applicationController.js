
const db = require("../database/db");

exports.submitApplication = (req, res) => {
    try {
        const {
            applicantName,
            applicantEmail,
            applicantPhone,
            internshipId,
            coverLetter
        } = req.body;

        // Validate required fields
        if (
            !applicantName ||
            !applicantEmail ||
            !applicantPhone ||
            !internshipId ||
            !coverLetter
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Validate name
        if (
            typeof applicantName !== "string" ||
            applicantName.trim().length < 2 ||
            applicantName.trim().length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Name must contain 2 to 100 characters."
            });
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof applicantEmail !== "string" ||
            applicantEmail.length > 254 ||
            !emailPattern.test(applicantEmail.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Validate phone number
        if (
            typeof applicantPhone !== "string" ||
            !/^[0-9+\-\s()]{7,15}$/.test(applicantPhone.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number."
            });
        }

        // Validate internship ID
        if (typeof internshipId !== "string" || !internshipId.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid internship."
            });
        }

        // Validate cover letter
        if (
            typeof coverLetter !== "string" ||
            coverLetter.trim().length < 10 ||
            coverLetter.trim().length > 1000
        ) {
            return res.status(400).json({
                success: false,
                message: "Cover letter must contain 10 to 1000 characters."
            });
        }

        // Check whether internship exists
        const internship = db.prepare(
            "SELECT id FROM internships WHERE id = ?"
        ).get(internshipId.trim());

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Selected internship does not exist."
            });
        }

        // Store application safely
        const statement = db.prepare(`
            INSERT INTO applications (
                applicant_name,
                applicant_email,
                applicant_phone,
                internship_id,
                cover_letter
            )
            VALUES (?, ?, ?, ?, ?)
        `);

        const result = statement.run(
            applicantName.trim(),
            applicantEmail.trim().toLowerCase(),
            applicantPhone.trim(),
            internshipId.trim(),
            coverLetter.trim()
        );

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            applicationId: result.lastInsertRowid
        });

    } catch (error) {
        console.error("Application submission error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to submit application. Please try again."
        });
    }
};
