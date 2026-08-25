// ======================================
// Load Quantitative by Default
// ======================================

window.onload = function () {
    loadCategory("Quantitative Aptitude");
};

// ======================================
// Load Category
// ======================================

function loadCategory(category) {

    const container = document.getElementById("topicContainer");

    container.innerHTML = "";

    const topics = aptitudeData[category];

    topics.forEach(topic => {

        let card = document.createElement("div");

        card.className = "topic-card";

        let formulas = "";

        if (topic.formulas) {

            formulas = `
                <div class="formula-box">
                    <h3>📖 Important Formulas</h3>
                    <ul>
                        ${topic.formulas.map(f => `<li>${f}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        let tricks = "";

        if (topic.tricks) {

            tricks = `
                <div class="trick-box">
                    <h3>⚡ Tricks</h3>
                    <ul>
                        ${topic.tricks.map(t => `<li>${t}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        let tips = "";

        if (topic.tips) {

            tips = `
                <div class="trick-box">
                    <h3>💡 Tips</h3>
                    <ul>
                        ${topic.tips.map(t => `<li>${t}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        card.innerHTML = `

            <h2>📘 ${topic.title}</h2>

            ${formulas}

            ${tricks}

            ${tips}

            <div class="button-group">

                <button class="youtube"
                    onclick="watchVideo('${topic.youtube}')">

                    🎥 Watch Tutorial

                </button>

                <button class="notes"
                    onclick="viewNotes('${topic.title}')">

                    📄 Notes

                </button>

                <button class="practice"
                    onclick="practiceQuestions('${topic.title}')">

                    💻 Practice

                </button>

                <button class="quiz"
                    onclick="takeQuiz('${topic.title}')">

                    🧪 Quiz

                </button>

                <button class="complete"
                    onclick="markCompleted('${topic.title}')">

                    ✔ Mark Complete

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}

// ======================================
// Search Topic
// ======================================

function searchTopic() {

    const keyword =
        document.getElementById("searchTopic")
        .value
        .toLowerCase();

    const container = document.getElementById("topicContainer");

    const cards = container.getElementsByClassName("topic-card");

    for (let card of cards) {

        const title =
            card.querySelector("h2")
            .innerText
            .toLowerCase();

        if (title.includes(keyword)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    }

}

// ======================================
// Watch Tutorial
// ======================================

function watchVideo(videoName) {

    const query = encodeURIComponent(videoName);

    window.open(
        "https://www.youtube.com/results?search_query=" + query,
        "_blank"
    );

}

// ======================================
// Notes
// ======================================

function viewNotes(topic){

    const notes = {

        "Profit & Loss": `
        <h2>📄 Profit & Loss Notes</h2>

        <p><b>Cost Price (CP):</b> Buying Price</p>

        <p><b>Selling Price (SP):</b> Selling Price</p>

        <h3>Formulas</h3>

        <ul>

            <li>Profit = SP - CP</li>

            <li>Loss = CP - SP</li>

            <li>Profit % = (Profit/CP) × 100</li>

            <li>Loss % = (Loss/CP) × 100</li>

        </ul>
        `,

        "Percentage":`
        <h2>📄 Percentage Notes</h2>

        <ul>

        <li>Percentage=(Value/Total)×100</li>

        <li>Increase % Formula</li>

        <li>Decrease % Formula</li>

        </ul>
        `

    };

    document.getElementById("popupContent").innerHTML =
    notes[topic] || "<h2>Notes Coming Soon</h2>";

    document.getElementById("popup").style.display="flex";

}



// ======================================
// Practice
// ======================================

function practiceQuestions(topic){

    const practiceLinks={

        "Profit & Loss":
        "https://www.indiabix.com/aptitude/profit-and-loss/",

        "Percentage":
        "https://www.indiabix.com/aptitude/percentage/",

        "Number System":
        "https://www.indiabix.com/aptitude/numbers/"

    };

    window.open(practiceLinks[topic],"_blank");

}



// ======================================
// Quiz
// ======================================



function takeQuiz(topic){

    console.log("Saving topic:", topic);

    localStorage.setItem("selectedTopic", topic);

    window.location.href = "quiz.html";

}
// ======================================
// Mark Completed
// ======================================

function markCompleted(topic){

    let completed =
    JSON.parse(localStorage.getItem("completedTopics")) || [];

    if(!completed.includes(topic)){

        completed.push(topic);

        localStorage.setItem(
        "completedTopics",
        JSON.stringify(completed));

        const buttons =
        document.querySelectorAll(".complete");

        buttons.forEach(btn=>{

            if(btn.parentElement.parentElement
            .querySelector("h2").innerText.includes(topic)){

                btn.innerHTML="✅ Completed";

                btn.style.background="#28a745";

            }

        });

    }

}