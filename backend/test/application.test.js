
const test = require("node:test");
const assert = require("node:assert");

const {
    submitApplication
} = require("../controllers/applicationController");

// Helper to simulate Express request and response
async function testApplication(data) {
    const req = {
        body: data
    };

    const res = {
        statusCode: 200,
        responseData: null,

        status(code) {
            this.statusCode = code;
            return this;
        },

        json(data) {
            this.responseData = data;
            return this;
        }
    };

    await submitApplication(req, res);

    return res;
}

// Valid sample application
const validApplication = {
    applicantName: "Test Student",
    applicantEmail: "teststudent@example.com",
    applicantPhone: "9876543210",
    internshipId: "INT-101",
    coverLetter: "I am interested in frontend development."
};

// Test 1: Missing required fields
test("Should reject applications with missing fields", async () => {
    const response = await testApplication({
        applicantName: "Test Student"
    });

    assert.strictEqual(response.statusCode, 400);
    assert.strictEqual(
        response.responseData.message,
        "All fields are required."
    );
});

// Test 2: Invalid email
test("Should reject invalid email addresses", async () => {
    const response = await testApplication({
        ...validApplication,
        applicantEmail: "invalid-email"
    });

    assert.strictEqual(response.statusCode, 400);
    assert.strictEqual(
        response.responseData.message,
        "Please enter a valid email address."
    );
});

// Test 3: Invalid phone number
test("Should reject invalid phone numbers", async () => {
    const response = await testApplication({
        ...validApplication,
        applicantPhone: "abc123"
    });

    assert.strictEqual(response.statusCode, 400);
    assert.strictEqual(
        response.responseData.message,
        "Please enter a valid phone number."
    );
});

// Test 4: Cover letter too short
test("Should reject short cover letters", async () => {
    const response = await testApplication({
        ...validApplication,
        coverLetter: "Hello"
    });

    assert.strictEqual(response.statusCode, 400);
    assert.strictEqual(
        response.responseData.message,
        "Cover letter must contain 10 to 1000 characters."
    );
});
