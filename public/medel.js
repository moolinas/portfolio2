// Frågor för MEDAL-nivå
const questions = [
    {
        question: "Vilken planet är den största i vårt solsystem?",
        answers: ["Saturnus", "Jupiter", "Mars", "Uranus"],
        correct: 1
    },
    {
        question: "Vilket år föll Berlinmuren?",
        answers: ["1989", "1992", "1975", "1983"],
        correct: 0
    },
    {
        question: "Hur många ben har en hummer?",
        answers: ["6", "8", "10", "12"],
        correct: 2
    },
    {
    question: "Vilket år landade den första människan på månen?",
    answers: ["1965", "1969", "1972", "1959"],
    correct: 1
},
{
    question: "Vilket nordiskt land har flest invånare?",
    answers: ["Finland", "Danmark", "Sverige", "Norge"],
    correct: 2
}
];

// ----- Samma quiz-funktioner som i script.js -----

let index = 0;

function loadQuestion() {
    const q = questions[index];
    document.getElementById("question").textContent = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((text, i) => {
        const btn = document.createElement("button");
        btn.textContent = text;
        btn.onclick = () => checkAnswer(i);
        answersDiv.appendChild(btn);
    });
}

function checkAnswer(i) {
    if (i === questions[index].correct) {
        alert("Rätt!");
    } else {
        alert("Fel!");
    }
}

document.getElementById("next").onclick = () => {
    index++;
    if (index < questions.length) loadQuestion();
    else alert("Quizet är slut!");
};

loadQuestion();
