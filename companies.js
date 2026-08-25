// ================================
// Get Elements
// ================================

const companySelect = document.getElementById("companySelect");
const roleSelect = document.getElementById("roleSelect");
const searchBtn = document.getElementById("searchBtn");
const resultSection = document.getElementById("resultSection");

// ================================
// Load Companies
// ================================

function loadCompanies(){

    companies.forEach(company=>{

        let option=document.createElement("option");

        option.value=company.name;

        option.textContent=company.name;

        companySelect.appendChild(option);

    });

}

loadCompanies();

// ================================
// Load Roles
// ================================

companySelect.addEventListener("change",function(){

    roleSelect.innerHTML="<option value=''>Select Role</option>";

    const selectedCompany=this.value;

    const company=companies.find(c=>c.name===selectedCompany);

    if(company){

        company.roles.forEach(role=>{

            let option=document.createElement("option");

            option.value=role;

            option.textContent=role;

            roleSelect.appendChild(option);

        });

    }

});

// ================================
// Search Preparation
// ================================

searchBtn.addEventListener("click",function(){

    const company=companySelect.value;

    const role=roleSelect.value;

    if(company==="" || role===""){

        alert("Please select Company and Role");

        return;

    }

    showPreparation(company,role);

});

// ================================
// Display Data
// ================================

function showPreparation(company,role){

    const data=rolePreparation[role];

    if(!data){

        resultSection.innerHTML=`

        <div class="company-details">

        <h2>${company}</h2>

        <h3>${role}</h3>

        <p>Preparation will be added soon.</p>

        </div>

        `;

        return;

    }

    let html=`

<div class="company-details">

<h1>${company}</h1>

<h2>${role}</h2>

<hr>

<h3>📌 Hiring Process</h3>

<ul>

${data.hiringProcess.map(item=>`<li>${item}</li>`).join("")}

</ul>

<h3>🎓 Eligibility</h3>

<ul>

${data.eligibility.map(item=>`<li>${item}</li>`).join("")}

</ul>

<h3>💻 Required Skills</h3>

<ul>

${data.skills.map(item=>`<li>${item}</li>`).join("")}

</ul>

<h3>🎯 Interview Rounds</h3>

`;

data.rounds.forEach(round=>{

html+=`

<div class="round">

<h4>${round.round}</h4>

<h5>${round.title}</h5>

<ul>

${round.topics ?

round.topics.map(topic=>`<li>${topic}</li>`).join("")

:""}

</ul>

</div>

`;

});

html+=`

<h3>🚀 Projects</h3>

<ul>

${data.projects.map(project=>`<li>${project}</li>`).join("")}

</ul>

<h3>📚 Resources</h3>

<ul>

${data.resources.map(resource=>`<li>${resource}</li>`).join("")}

</ul>

<h3>📝 Mock Tests</h3>

<ul>

${data.mockTests.map(test=>`<li>${test}</li>`).join("")}

</ul>

<div style="margin-top:30px;">

<button class="start-btn">

Start Preparation

</button>

</div>

</div>

`;

resultSection.innerHTML=html;

}