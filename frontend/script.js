
// API endpoints
const API_URL = "/api/internships";
const APPLICATION_API_URL = "/api/applications";

// Get HTML elements
const internshipContainer = document.getElementById("internshipContainer");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");

const applicationForm = document.getElementById("applicationForm");
const internshipSelect = document.getElementById("internshipSelect");
const applicationSubmit = document.getElementById("applicationSubmit");
const applicationStatus = document.getElementById("applicationStatus");

// Store internships received from backend
let internships = [];

// Show messages inside internship section
function showMessage(message, className = "") {
    internshipContainer.replaceChildren();

    const messageElement = document.createElement("p");
    messageElement.className = className;
    messageElement.textContent = message;

    internshipContainer.appendChild(messageElement);
}

// Validate API response
function validateInternships(data) {
    if (!Array.isArray(data)) {
        throw new Error("Invalid internship data received.");
    }

    data.forEach(internship => {
        if (
            !internship.id ||
            !internship.title ||
            !internship.domain ||
            !Array.isArray(internship.skills)
        ) {
            throw new Error("Some internship records are incomplete.");
        }
    });

    return true;
}

// Populate internship dropdown
function populateInternshipDropdown() {
    internshipSelect.replaceChildren();

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select an internship";

    internshipSelect.appendChild(defaultOption);

    internships.forEach(internship => {
        const option = document.createElement("option");

        option.value = internship.id;
        option.textContent = `${internship.title} (${internship.id})`;

        internshipSelect.appendChild(option);
    });
}

// Fetch internships from backend
async function fetchInternships() {
    showMessage("Loading internships...", "loading-state");

    try {
        const response = await fetch(`${API_URL}?limit=50`);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Failed to load internships.");
        }

        validateInternships(result.data);

        internships = result.data;

        populateInternshipDropdown();
        displayInternships(internships);

    } catch (error) {
        console.error("API Error:", error);

        internshipContainer.replaceChildren();

        const errorBox = document.createElement("div");
        errorBox.className = "error-state";
        errorBox.setAttribute("role", "alert");

        const heading = document.createElement("h3");
        heading.textContent = "Something went wrong!";

        const description = document.createElement("p");
        description.textContent = error.message;

        const retryButton = document.createElement("button");
        retryButton.textContent = "Try Again";
        retryButton.addEventListener("click", fetchInternships);

        errorBox.append(heading, description, retryButton);
        internshipContainer.appendChild(errorBox);
    }
}

// Display internship cards safely
function displayInternships(internshipList) {
    internshipContainer.replaceChildren();

    if (internshipList.length === 0) {
        showMessage("No internships found. Try another search or filter.", "empty-state");
        return;
    }

    internshipList.forEach(internship => {
        const card = document.createElement("article");
        card.className = "internship-card";

        const id = document.createElement("p");
        id.className = "internship-id";
        id.textContent = internship.id;

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const domain = document.createElement("p");
        domain.className = "domain";
        domain.textContent = internship.domain;

        const location = document.createElement("p");
        location.textContent = `📍 ${internship.location}`;

        const mode = document.createElement("p");
        mode.textContent = `💼 ${internship.mode}`;

        const openings = document.createElement("p");
        openings.textContent = `Openings: ${internship.openings}`;

        const skillsContainer = document.createElement("div");
        skillsContainer.className = "skills";

        internship.skills.forEach(skill => {
            const skillTag = document.createElement("span");
            skillTag.className = "skill-tag";
            skillTag.textContent = skill;
            skillsContainer.appendChild(skillTag);
        });

        card.append(
            id,
            title,
            domain,
            location,
            mode,
            openings,
            skillsContainer
        );

        internshipContainer.appendChild(card);
    });
}

// Search and filter internships
function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filteredInternships = internships.filter(internship => {

        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.domain.toLowerCase().includes(searchText) ||
            internship.skills.some(skill =>
                skill.toLowerCase().includes(searchText)
            );

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredInternships);
}

// Submit application to backend
async function submitApplication(event) {
    event.preventDefault();

    if (!applicationForm.reportValidity()) {
        return;
    }

    const applicationData = {
        applicantName: document.getElementById("applicantName").value.trim(),
        applicantEmail: document.getElementById("applicantEmail").value.trim(),
        applicantPhone: document.getElementById("applicantPhone").value.trim(),
        internshipId: internshipSelect.value,
        coverLetter: document.getElementById("coverLetter").value.trim()
    };

    applicationSubmit.disabled = true;
    applicationSubmit.textContent = "Submitting...";
    applicationStatus.textContent = "Please wait while we submit your application.";
    applicationStatus.className = "loading-state";

    try {
        const response = await fetch(APPLICATION_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(applicationData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Application submission failed.");
        }

        applicationStatus.textContent =
            "Application submitted successfully! Your application ID is " +
            result.applicationId + ".";

        applicationStatus.className = "success-state";

        applicationForm.reset();

    } catch (error) {
        console.error("Application Error:", error);

        applicationStatus.textContent =
            error.message + " You can try submitting again.";

        applicationStatus.className = "error-state";

    } finally {
        applicationSubmit.disabled = false;
        applicationSubmit.textContent = "Submit Application";
    }
}

// Listen for search and filter changes
searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

// Listen for application form submission
applicationForm.addEventListener("submit", submitApplication);

// Load internships when page opens
fetchInternships();
