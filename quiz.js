const topic = localStorage.getItem("selectedTopic");

if (!topic) {
    alert("Please select a topic first.");
    window.location.href = "aptitude.html";
}

const questions = quizData[topic];

if (!questions) {
    alert("Quiz not found for " + topic);
    window.location.href = "aptitude.html";
}

let current = 0;
let score = 0;
let selected = "";

document.getElementById("quizTitle").textContent = topic + " Quiz";
document.getElementById("totalQuestions").textContent = questions.length;

loadQuestion();

function loadQuestion(){

    selected = "";

    const q = questions[current];

    document.getElementById("currentQuestion").textContent = current + 1;
    document.getElementById("question").textContent = q.question;

    const options = document.getElementById("options");

    options.innerHTML = "";

    q.options.forEach(option=>{

        const div=document.createElement("div");

        div.className="option";

        div.textContent=option;

        div.onclick=function(){

            document.querySelectorAll(".option").forEach(o=>{
                o.classList.remove("selected");
            });

            div.classList.add("selected");

            selected=option;

        };

        options.appendChild(div);

    });

}

document.getElementById("nextBtn").addEventListener("click",function(){

    if(selected===""){

        alert("Please select an answer.");

        return;

    }

    if(selected===questions[current].answer){

        score++;

    }

    current++;

    if(current<questions.length){

        loadQuestion();

    }

    else{

        showResult();

    }

});

function showResult(){

    localStorage.setItem(topic+"Score",score);

    document.querySelector(".quiz-card").innerHTML=`

    <div class="result">

        <h1>🎉 Quiz Completed</h1>

        <h2>Your Score</h2>

        <h1>${score}/${questions.length}</h1>

        <button onclick="location.reload()">Retry Quiz</button>

        <button onclick="window.location.href='aptitude.html'">
        Back to Aptitude
        </button>

    </div>

    `;

}