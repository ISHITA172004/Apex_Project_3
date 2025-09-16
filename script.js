// Quiz Data
const quiz = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Python", "JavaScript", "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: "Jupiter"
    },
    {
        question: "Which of these is a JavaScript framework?",
        options: ["Django", "React", "Laravel", "Rails"],
        answer: "React"
    }
];

let currentQuestion = 0;

// Load Quiz Question
function loadQuestion() {
    const q = quiz[currentQuestion];
    document.getElementById("question").textContent = q.question;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(button);
    });
    document.getElementById("result").textContent = "";
}

// Check Answer
function checkAnswer(selected) {
    const q = quiz[currentQuestion];
    const resultDiv = document.getElementById("result");
    if (selected === q.answer) {
        resultDiv.textContent = "Correct!";
        resultDiv.style.color = "green";
    } else {
        resultDiv.textContent = "Wrong! The correct answer is " + q.answer;
        resultDiv.style.color = "red";
    }
    currentQuestion++;
    if (currentQuestion < quiz.length) {
        setTimeout(loadQuestion, 1000);
    } else {
        setTimeout(() => {
            document.getElementById("quiz-container").innerHTML = "<h2>Quiz Completed!</h2>";
        }, 1000);
    }
}

// Initialize Quiz
document.addEventListener("DOMContentLoaded", loadQuestion);

// Jokes API Integration
document.getElementById("joke-btn").addEventListener("click", fetchJoke);

function fetchJoke() {
    const jokeDiv = document.getElementById("joke");
    jokeDiv.textContent = "Fetching joke...";

    fetch('https://api.chucknorris.io/jokes/random')
        .then(response => response.json())
        .then(data => {
            jokeDiv.textContent = data.value;
        })
        .catch(error => {
            jokeDiv.textContent = "Failed to fetch joke.";
            console.error("Error fetching joke:", error);
        });
}
