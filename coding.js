// ================================
// Current Topic
// ================================

let currentTopic = "Arrays & Hashing";

// Load page

window.onload = function(){

    loadTopic();

};

// ================================
// Load Selected Topic
// ================================

function loadTopic(){

    currentTopic =
    document.getElementById("topicSelect").value;

    const problems = codingData[currentTopic];

    const container =
    document.getElementById("problemContainer");

    container.innerHTML="";

    const completed =
    JSON.parse(localStorage.getItem(currentTopic))
    || [];

    problems.forEach((problem,index)=>{

        const checked =
        completed.includes(index);

        let difficultyClass="easy";

        if(problem.difficulty==="Medium")
            difficultyClass="medium";

        if(problem.difficulty==="Hard")
            difficultyClass="hard";

        const companies =
        problem.companies
        .map(c=>`<span class="badge company">${c}</span>`)
        .join("");

        container.innerHTML += `

        <div class="problem-card">

            <div class="problem-header">

                <div class="problem-title">

                    <input
                    type="checkbox"

                    ${checked?"checked":""}

                    onchange="toggleComplete(${index})">

                    <h3>${problem.title}</h3>

                </div>

                <span class="badge ${difficultyClass}">
                ${problem.difficulty}
                </span>

            </div>

            <div class="problem-info">

                ${companies}

            </div>

            <div class="actions">

                <button
                class="solve-btn"

                onclick="window.open('${problem.leetcode}','_blank')">

                🔗 Solve

                </button>

                <button
                class="note-btn"

                onclick="notes('${problem.title}')">

                📝 Notes

                </button>

                <button
                class="star-btn"

                onclick="favorite('${problem.title}')">

                ⭐ Favorite

                </button>

            </div>

        </div>

        `;

    });

    updateProgress();

}

// ================================
// Complete Problem
// ================================

function toggleComplete(index){

    let completed =
    JSON.parse(localStorage.getItem(currentTopic))
    || [];

    if(completed.includes(index)){

        completed =
        completed.filter(i=>i!==index);

    }

    else{

        completed.push(index);

    }

    localStorage.setItem(
    currentTopic,
    JSON.stringify(completed));

    updateProgress();

}

// ================================
// Progress
// ================================

function updateProgress(){

    const total =
    codingData[currentTopic].length;

    const completed =
    JSON.parse(localStorage.getItem(currentTopic))
    || [];

    const percent =
    total===0 ? 0 :
    (completed.length/total)*100;

    document.getElementById("progressBar")
    .style.width = percent+"%";

    document.getElementById("progressText")
    .innerText =
    completed.length+
    " / "+
    total+
    " Completed";

}

// ================================
// Search
// ================================

function searchProblem(){

    const keyword =
    document.getElementById("searchProblem")
    .value
    .toLowerCase();

    document
    .querySelectorAll(".problem-card")
    .forEach(card=>{

        const title =
        card
        .querySelector("h3")
        .innerText
        .toLowerCase();

        card.style.display =
        title.includes(keyword)
        ?"block":"none";

    });

}

// ================================
// Favorite
// ================================

function favorite(problem){

    let fav =
    JSON.parse(localStorage.getItem("favorites"))
    || [];

    if(!fav.includes(problem)){

        fav.push(problem);

        localStorage.setItem(
        "favorites",
        JSON.stringify(fav));

        alert("⭐ Added to Favorites");

    }

    else{

        alert("Already in Favorites");

    }

}

// ================================
// Notes
// ================================

function notes(problem){

    let text =
    prompt("Write Notes for "+problem);

    if(text!=null){

        localStorage.setItem(
        problem+"_notes",
        text);

        alert("Notes Saved");

    }

}