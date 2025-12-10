const questions = [
    {
        question: "Vad heter Sveriges huvudstad?",
        answers: ["Göteborg", "Malmö", "Stockholm", "Uppsala"],
        correct: 2
    },
    {
        question: "Vilket år började andra världskriget?",
        answers: ["1914", "1939", "1945", "1929"],
        correct: 1
    },
    {
        question: "Vad heter Norges huvudstad?",
        answers: ["Trondheim", "Oslo", "Kongsvinger", "Stavanger"],
        correct: 1
    },
    {
        question: "Vilket djur är inte ett däggdjur?",
        answers: ["Pingvin", "Val", "Zebra", "Näbbdjur"],
        correct: 0
    },
    {
        question: "Vilket år slutade andra världskriget?",
        answers: ["1914", "1939", "1945", "1929"],
        correct: 2
    }
];

let index = 0;

function loadQuestion() {
    const q = questions[index];
    document.getElementById("question").textContent = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = ""; // töm föregående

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
