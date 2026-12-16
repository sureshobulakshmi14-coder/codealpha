
const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    },
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language."
    }
];

let currentIndex = 0;
let answerVisible = false;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentIndex].question;

    document.getElementById("answer").innerText =
        answerVisible ? flashcards[currentIndex].answer : "";

    document.getElementById("answer").style.display =
        answerVisible ? "block" : "none";
}

function showAnswer() {
    answerVisible = !answerVisible;
    displayCard();
}

function nextCard() {
    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    answerVisible = false;
    displayCard();
}

function previousCard() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    answerVisible = false;
    displayCard();
}

displayCard();

function addFlashcard() {
    const question = document.getElementById("newQuestion").value.trim();
    const answer = document.getElementById("newAnswer").value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    alert("Flashcard Added Successfully!");

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    currentIndex = flashcards.length - 1;
    answerVisible = false;
    displayCard();
}

function editFlashcard() {
    const newQuestion = prompt(
        "Edit Question:",
        flashcards[currentIndex].question
    );

    if (newQuestion === null) return;

    const newAnswer = prompt(
        "Edit Answer:",
        flashcards[currentIndex].answer
    );

    if (newAnswer === null) return;

    if (newQuestion.trim() === "" || newAnswer.trim() === "") {
        alert("Question and answer cannot be empty!");
        return;
    }

    flashcards[currentIndex].question = newQuestion.trim();
    flashcards[currentIndex].answer = newAnswer.trim();

    displayCard();
    alert("Flashcard Updated!");
}

function deleteFlashcard() {
    if (!confirm("Are you sure you want to delete this card?")) {
        return;
    }

    flashcards.splice(currentIndex, 1);

    if (flashcards.length === 0) {
        document.getElementById("question").innerText = "No Flashcards Available";
        document.getElementById("answer").innerText = "";
        currentIndex = 0;
        return;
    }

    currentIndex = currentIndex % flashcards.length;
    answerVisible = false;
    displayCard();

    alert("Flashcard Deleted!");
}


