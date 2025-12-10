const questions = [
    {
        question: "Vilken matematiker är känd för sina 'sista teorem'?",
        answers: ["Isaac Newton", "Pythagoras", "Pierre de Fermat", "Leonhard Euler"],
        correct: 2
    },
    {
        question: "Vilket århundrade började Renässansen i Europa?",
        answers: ["1200-talet", "1300-talet", "1400-talet", "1500-talet"],
        correct: 2
    },
    {
        question: "Vad heter det största havsdjuret?",
        answers: ["Blåval", "Kaskelot", "Haj", "Späckhuggare"],
        correct: 0
    },
    {
        question: "Vilken fysikaliskt konstant betecknas med c?",
        answers: ["Ljusets hastighet i vakuum", "Gravitationskonstanten", "Plancks konstant", "Elektrisk resistans"],
        correct: 0
    }
];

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