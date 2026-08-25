// =====================================
// Load Default Topic
// =====================================

window.onload = function(){

    loadTopic();

};

// =====================================
// Load Topic
// =====================================

function loadTopic(){

    const topic =
    document.getElementById("topicSelect").value;

    const data =
    oopsData[topic];

    const container =
    document.getElementById("topicContainer");

    container.innerHTML = "";

    if(!data){

        container.innerHTML =
        "<h2>No Data Available</h2>";

        return;

    }

    data.forEach(item=>{

        const practiceList =
        item.practice
        .map(link=>`<li>${link}</li>`)
        .join("");

        const interviewList =
        item.interview
        .map(q=>`<li>${q}</li>`)
        .join("");

        container.innerHTML += `

        <div class="topic-card">

            <h2>☕ ${item.title}</h2>

            <div class="note-box">

                <h3>📖 Notes</h3>

                <ul>

                    ${item.notes.map(note=>`<li>${note}</li>`).join("")}

                </ul>

            </div>

            <div class="code-box">

                <h3>💻 Java Example</h3>

                <pre>${item.code}</pre>

            </div>

            <div class="interview-box">

                <h3>❓ Interview Questions</h3>

                <ul>

                    ${interviewList}

                </ul>

            </div>

            <div class="practice-box">

                <h3>📝 Practice Resources</h3>

                <ul>

                    ${practiceList}

                </ul>

            </div>

            <div class="button-group">

                <button
                class="youtube"
                onclick="watchVideo('${item.youtube}')">

                🎥 Watch Tutorial

                </button>

                <button
                class="practice"
                onclick="practiceOOPS()">

                💻 Practice

                </button>

                <button
                class="notes"
                onclick="downloadNotes('${item.title}')">

                📄 Notes

                </button>

                <button
                class="quiz"
                onclick="startQuiz('${item.title}')">

                🧪 Quiz

                </button>

            </div>

        </div>

        `;

    });

}

// =====================================
// Search
// =====================================

function searchTopic(){

    const keyword =
    document.getElementById("searchTopic")
    .value
    .toLowerCase();

    document
    .querySelectorAll(".topic-card")
    .forEach(card=>{

        const title =
        card
        .querySelector("h2")
        .innerText
        .toLowerCase();

        card.style.display =
        title.includes(keyword)
        ? "block"
        : "none";

    });

}

// =====================================
// Watch Tutorial
// =====================================

function watchVideo(video){

    const query =
    encodeURIComponent(video);

    window.open(

    "https://www.youtube.com/results?search_query="+query,

    "_blank"

    );

}

// =====================================
// Practice
// =====================================

function practiceOOPS(){

    window.open(

    "https://www.hackerrank.com/domains/tutorials/10-days-of-java",

    "_blank"

    );

}

// =====================================
// Notes
// =====================================

function downloadNotes(topic){

    alert(topic + " Notes Coming Soon!");

}

// =====================================
// Quiz
// =====================================

function startQuiz(topic){

    alert(topic + " Quiz Coming Soon!");

}