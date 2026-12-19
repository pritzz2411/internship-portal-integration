
async function loadInternships() {

    try {

        const response = await fetch("data/internships.json");

        if (!response.ok) {
            throw new Error("Unable to load internship data.");
        }

        const data = await response.json();

        if (!Array.isArray(data.internships)) {
            throw new Error("Invalid internship data format.");
        }

        validateInternships(data.internships);

        internships.length = 0;
        internships.push(...data.internships);

        displayInternships(internships);

    } catch (error) {

    console.error("INTERNSHIP LOADING ERROR:", error);

    showError(error.message);

}
}

loadInternships();
