const questions = [
    {
        question: "Which planet in our solar system has a rotation period longer than its orbital period?",
        options: {
            A: "Mercury",
            B: "Venus",
            C: "Mars",
            D: "Uranus"
        },
        answer: "B"
    },

    {
        question: "Which 1494 agreement divided newly discovered lands outside Europe between Spain and Portugal?",
        options: {
            A: "Treaty of Versailles",
            B: "Treaty of Utrecht",
            C: "Treaty of Tordesillas",
            D: "Treaty of Paris"
        },
        answer: "C"
    },

    {
        question: "Where is the Challenger Deep, the deepest known point in Earth's oceans?",
        options: {
            A: "Atlantic Ocean",
            B: "Indian Ocean",
            C: "Arctic Ocean",
            D: "Pacific Ocean"
        },
        answer: "D"
    },

    {
        question: "Which chemical element has the atomic number 74?",
        options: {
            A: "Tungsten",
            B: "Platinum",
            C: "Osmium",
            D: "Iridium"
        },
        answer: "A"
    },

    {
        question: "What was the capital of the Byzantine Empire?",
        options: {
            A: "Athens",
            B: "Constantinople",
            C: "Alexandria",
            D: "Rome"
        },
        answer: "B"
    },

    {
        question: "What does a light-year measure?",
        options: {
            A: "Time",
            B: "Brightness",
            C: "Distance",
            D: "Speed"
        },
        answer: "C"
    },

    {
        question: "What was the name of the first artificial satellite launched into space?",
        options: {
            A: "Apollo 11",
            B: "Voyager 1",
            C: "Explorer 1",
            D: "Sputnik 1"
        },
        answer: "D"
    },

    {
        question: "Which is the largest natural moon in our solar system?",
        options: {
            A: "Titan",
            B: "Ganymede",
            C: "Europa",
            D: "Triton"
        },
        answer: "B"
    },

    {
        question: "Who played a major role in deciphering the ancient Linear B writing system?",
        options: {
            A: "Michael Ventris",
            B: "Howard Carter",
            C: "Jean-François Champollion",
            D: "Arthur Evans"
        },
        answer: "A"
    },

    {
        question: "Which enzyme is primarily responsible for fixing carbon dioxide during the Calvin cycle?",
        options: {
            A: "Amylase",
            B: "Pepsin",
            C: "RuBisCO",
            D: "Lipase"
        },
        answer: "C"
    }
];

const questionNumber = document.querySelector("#questionNumber");
const scoreDisplay = document.querySelector("#score");
const questionDisplay = document.querySelector("#question");

const optionA = document.querySelector("#optionA");
const optionB = document.querySelector("#optionB");
const optionC = document.querySelector("#optionC");
const optionD = document.querySelector("#optionD");

const quizForm = document.querySelector("#quizForm");
const feedback = document.querySelector("#feedback");

const submitButton = document.querySelector("#submitButton");
const nextButton = document.querySelector("#nextButton");

const resultContainer = document.querySelector("#resultContainer");
const finalScore = document.querySelector("#finalScore");
const restartButton = document.querySelector("#restartButton");

let currentQuestion = 0;
let score = 0;

function showQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionDisplay.textContent = current.question;

    optionA.textContent = current.options.A;
    optionB.textContent = current.options.B;
    optionC.textContent = current.options.C;
    optionD.textContent = current.options.D;

    quizForm.reset();

    feedback.textContent = "";

    submitButton.hidden = false;
    nextButton.hidden = true;

}

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedAnswer = document.querySelector('input[name="answer"]:checked');

    if (!selectedAnswer) {
        feedback.textContent = "Please select an answer first.";
        feedback.className = "error";
        return;
    }

    if (selectedAnswer.value === questions[currentQuestion].answer) {

        feedback.textContent = "Correct! Well done.";
        feedback.className = "success";

        score++;

    } else {

        feedback.textContent = "Incorrect! Better luck next time.";
        feedback.className = "error";

    }

    scoreDisplay.textContent = `Score: ${score}`;

    submitButton.hidden = true;
    nextButton.hidden = false;

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.disabled = true;
    });

});

nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        document.querySelectorAll('input[name="answer"]').forEach(input => {
            input.disabled = false;
        });

        showQuestion();

    } else {

        quizForm.hidden = true;
        nextButton.hidden = true;

        resultContainer.hidden = false;

        finalScore.textContent = `You scored ${score} out of ${questions.length}!`;

    }

});

restartButton.addEventListener("click", function() {

    currentQuestion = 0;
    score = 0;

    quizForm.hidden = false;
    resultContainer.hidden = true;

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.disabled = false;
    });

    showQuestion();

});

