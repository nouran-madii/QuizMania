const quizData = [
  {
    question: "What is the capital of France?",
    answers: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2,
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1,
  },
  {
    question: "What is the largest mammal in the world?",
    answers: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    correct: 1,
  },
  {
    question: "In what year did the Titanic sink?",
    answers: ["1910", "1911", "1912", "1913"],
    correct: 2,
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: ["Go", "Gd", "Au", "Ag"],
    correct: 2,
  },
  {
    question: "Which country invented pizza?",
    answers: ["France", "Italy", "Greece", "Spain"],
    correct: 1,
  },
  {
    question: "What is the fastest land animal?",
    answers: ["Lion", "Cheetah", "Leopard", "Tiger"],
    correct: 1,
  },
  {
    question: "How many sides does a hexagon have?",
    answers: ["5", "6", "7", "8"],
    correct: 1,
  },
  {
    question: "What is the smallest country in the world?",
    answers: ["Monaco", "Nauru", "Vatican City", "San Marino"],
    correct: 2,
  },
  {
    question: "Which instrument did Mozart primarily compose for?",
    answers: ["Violin", "Piano", "Flute", "Cello"],
    correct: 1,
  },
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function displayQuestion() {
  const question = quizData[currentQuestion];
  document.getElementById("questionText").textContent = question.question;

  const answersContainer = document.getElementById("answersContainer");
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = answer;
    button.onclick = () => selectAnswer(index);
    answersContainer.appendChild(button);
  });

  updateProgress();
  updateNextButton();
}

function selectAnswer(answerIndex) {
  selectedAnswer = answerIndex;

  // Remove selection from all buttons
  document.querySelectorAll(".answer-option").forEach((btn) => {
    btn.classList.remove("selected");
  });

  // Add selection to clicked button
  document
    .querySelectorAll(".answer-option")
    [answerIndex].classList.add("selected");

  updateNextButton();
}

function updateNextButton() {
  const nextBtn = document.getElementById("nextBtn");
  nextBtn.disabled = selectedAnswer === null;
}

function checkAnswer() {
  if (selectedAnswer === quizData[currentQuestion].correct) {
    score++;
    updateScore();
    return true;
  }
  return false;
}

function updateScore() {
  document.getElementById("score").textContent = score;
}

function updateProgress() {
  const progress = ((currentQuestion + 1) / quizData.length) * 100;
  document.getElementById("progress").style.width = progress + "%";
}

function nextQuestion() {
  checkAnswer();
  currentQuestion++;
  selectedAnswer = null;

  if (currentQuestion < quizData.length) {
    displayQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById("quizSection").style.display = "none";
  document.getElementById("resultsContainer").style.display = "block";

  const finalScore = document.getElementById("finalScore");
  const resultMessage = document.getElementById("resultMessage");

  finalScore.textContent = `Your Final Score: ${score}/${quizData.length}`;

  const percentage = (score / quizData.length) * 100;

  if (percentage >= 90) {
    resultMessage.innerHTML = "🌟 Excellent! You're a trivia master!";
    resultMessage.style.color = "#4B0082";
  } else if (percentage >= 70) {
    resultMessage.innerHTML = "👍 Great job! Well done!";
    resultMessage.style.color = "#4B0082";
  } else if (percentage >= 50) {
    resultMessage.innerHTML = "👌 Good effort! Keep practicing!";
    resultMessage.style.color = "#4B0082";
  } else {
    resultMessage.innerHTML =
      "📚 Better luck next time! Study up and try again!";
    resultMessage.style.color = "#4B0082";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  updateScore();
  document.getElementById("quizSection").style.display = "block";
  document.getElementById("resultsContainer").style.display = "none";

  displayQuestion();
}

// Initialize the quiz
displayQuestion();
