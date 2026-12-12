
const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It creates the structure of web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make web pages interactive."
    },
    {
        question: "What is Python?",
        answer: "Python is a high-level, easy-to-learn programming language."
    },
    {
        question: "What is an algorithm?",
        answer: "An algorithm is a step-by-step procedure to solve a problem."
    },
    {
        question: "What is a database?",
        answer: "A database is an organized collection of information."
    },
    {
        question: "What is the CPU?",
        answer: "CPU stands for Central Processing Unit. It processes instructions in a computer."
    },
    {
        question: "What is RAM?",
        answer: "RAM stands for Random Access Memory. It temporarily stores data while programs are running."
    },
    {
        question: "What is an operating system?",
        answer: "An operating system manages computer hardware and software resources."
    },
    {
        question: "What is the Internet?",
        answer: "The Internet is a global network that connects computers and devices."
    }
];

let currentIndex = 0;

const flashcard = document.getElementById("flashcard");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Display the current flashcard
function showCard() {
    const card = flashcards[currentIndex];

    question.textContent = card.question;
    answer.textContent = card.answer;

    progressText.textContent =
        `Card ${currentIndex + 1} of ${flashcards.length}`;

    progressFill.style.width =
        ((currentIndex + 1) / flashcards.length * 100) + "%";

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === flashcards.length - 1;

    flashcard.classList.remove("flipped");
}

// Flip the flashcard
flashcard.addEventListener("click", function() {
    flashcard.classList.toggle("flipped");
});

// Previous card
prevBtn.addEventListener("click", function() {
    if (currentIndex > 0) {
        currentIndex--;
        showCard();
    }
});

// Next card
nextBtn.addEventListener("click", function() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        showCard();
    }
});

// Initialize app
showCard();
