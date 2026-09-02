import { initAuthGuard } from "./auth-guard.js";

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false
});

const companySelect = document.getElementById("companySelect");
const roleSelect = document.getElementById("roleSelect");
const searchBtn = document.getElementById("searchBtn");
const resultSection = document.getElementById("resultSection");

function loadCompanies() {
    if (!companySelect || typeof companies === "undefined") return;

    companies.forEach((company) => {
        const option = document.createElement("option");
        option.value = company.name;
        option.textContent = company.name;
        companySelect.appendChild(option);
    });
}

loadCompanies();

companySelect.addEventListener("change", function () {
    roleSelect.innerHTML = "<option value=''>Select Role</option>";
    const selectedCompany = this.value;
    const company = typeof companies !== "undefined" ? companies.find((c) => c.name === selectedCompany) : null;

    if (company) {
        company.roles.forEach((role) => {
            const option = document.createElement("option");
            option.value = role;
            option.textContent = role;
            roleSelect.appendChild(option);
        });
    }
});

searchBtn.addEventListener("click", function () {
    const company = companySelect.value;
    const role = roleSelect.value;

    if (company === "" || role === "") {
        alert("Please select both a Company and a Role to view the roadmap.");
        return;
    }

    showPreparation(company, role);
});

function showPreparation(company, role) {
    const data = typeof rolePreparation !== "undefined" ? rolePreparation[role] : null;

    if (!data) {
        resultSection.innerHTML = `
            <div class="company-details">
                <h2>${company}</h2>
                <h3>${role}</h3>
                <p>Preparation roadmap for this role will be updated soon.</p>
            </div>
        `;
        return;
    }

    let roundsHTML = "";
    data.rounds.forEach((round) => {
        roundsHTML += `
            <div class="round-card">
                <h4><i class="fa-solid fa-flag-checkered"></i> ${round.round}: ${round.title}</h4>
                <ul>
                    ${round.topics ? round.topics.map((topic) => `<li><i class="fa-solid fa-angle-right"></i> ${topic}</li>`).join("") : ""}
                </ul>
            </div>
        `;
    });

    resultSection.innerHTML = `
        <div class="company-details">
            <div class="company-header-info">
                <h1><i class="fa-solid fa-building"></i> ${company}</h1>
                <h2><i class="fa-solid fa-user-tie"></i> ${role} Roadmap</h2>
            </div>

            <div class="section-block">
                <h3>📌 Hiring Process Overview</h3>
                <ul class="step-list">
                    ${data.hiringProcess.map((item) => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <div class="section-block">
                <h3>🎓 Eligibility Criteria</h3>
                <ul class="bullet-list">
                    ${data.eligibility.map((item) => `<li><i class="fa-solid fa-check"></i> ${item}</li>`).join("")}
                </ul>
            </div>

            <div class="section-block">
                <h3>💻 Required Technical & Soft Skills</h3>
                <div class="skills-pill-container">
                    ${data.skills.map((skill) => `<span class="skill-pill">${skill}</span>`).join("")}
                </div>
            </div>

            <div class="section-block">
                <h3>🎯 Detailed Interview Rounds</h3>
                <div class="rounds-grid">
                    ${roundsHTML}
                </div>
            </div>

            <div class="section-block">
                <h3>🚀 Recommended Projects for Resume</h3>
                <ul class="bullet-list">
                    ${data.projects.map((proj) => `<li><i class="fa-solid fa-laptop-code"></i> ${proj}</li>`).join("")}
                </ul>
            </div>

            <div class="section-block">
                <h3>📚 Curated Preparation Resources</h3>
                <ul class="bullet-list">
                    ${data.resources.map((res) => `<li><i class="fa-solid fa-book-bookmark"></i> ${res}</li>`).join("")}
                </ul>
            </div>

            <div class="action-footer">
                <button class="start-btn" onclick="startPrepNow()">
                    <i class="fa-solid fa-rocket"></i> Start Practice (Coding & Aptitude)
                </button>
            </div>
        </div>
    `;

    resultSection.scrollIntoView({ behavior: "smooth" });
}

window.startPrepNow = function () {
    window.location.href = "coding.html";
};