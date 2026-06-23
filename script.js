const questions = [
  {
    question: "What does HTML stand for?",
    option: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Mark Language"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    option: ["HTML", "CSS", "JQuary", "XML"],
    answer: 1
  },
  {
    question: "Which is used for interactivity in web pages?",
    option: ["Python", "Javascript", "C++", "Java"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    option: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style System",
      "Colorful Style Sheets"
    ],
    answer: 1
  },
  {
    question: "Which HTML tag is used to define JavaScript?",
    option: ["<script>", "<js>", "<html>", "<div>"],
    answer: 0
  },
  {
    question: "Which tag creates a hyperlink?",
    option: ["<div>", "<a>", "<img>", "<h1>"],
    answer: 1
  },
  {
    question: "Which company developed JavaScript?",
    option: ["Microsoft", "Google", "Netscape", "Apple"],
    answer: 2
  },
  {
    question: "Which method selects an element by id?",
    option: ["querySelectorAll()", "getElementById()", "getClassName()", "select()"],
    answer: 1
  },
  {
    question: "Which keyword declares a variable?",
    option: ["var", "let", "const", "All of these"],
    answer: 3
  },
  {
    question: "Which HTML tag inserts an image?",
    option: ["<picture>", "<Image>", "<img>", "src"],
    answer: 2
  },
];

// Elements
const startScreen = document.getElementById("startScreen");
const quizContainer = document.getElementById("quizContainer");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const questionNumber = document.getElementById("questionNumber");
const scoreEl = document.getElementById("score");
const progress = document.getElementById("progress");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");

let currentIndex = 0;
let score = 0;
let selected = false;

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  selected = false;

  const current = questions[currentIndex];

  questionEl.textContent = current.question;
  questionNumber.textContent = `Question $ {currentIndex + 1} of ${questions.length}`;
 
  optionsEl.innerHTML = "";

  current.option.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;

    btn.addEventListener("click", () => selectAnswer(btn, index));

    optionsEl.appendChild(btn);
  });

  updateProgress();
}

// ===== Select Answer =====
function selectAnswer(btn, index) {
  if (selected) return;
  selected = true;

  const correctIndex = questions[currentIndex].answer;

  const allBtns = document.querySelectorAll(".option-btn");

  allBtns.forEach((b, i) => {
    b.disabled = true;

    if (i === correctIndex) {
      b.classList.add("correct");
    } else if (i === index) {
      b.classList.add("wrong");
    }
  });

  if (index === correctIndex) {
    score++;
    scoreEl.textContent = `Score: ${score}`;
  }
}

// ===== Next Question =====
nextBtn.addEventListener("click", () => {
  if (!selected) return;

  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// ===== Progress Bar =====
function updateProgress() {
  const percent = (currentIndex / questions.length) * 100;
  progress.style.width = percent + "%";
}

// ===== Show Result =====
function showResult() {
  quizContainer.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  finalScore.textContent = `Your Score: ${score} / ${questions.length}`;

  if (score === 10) {
    resultMessage.textContent = "Perfect Score! You're a Frontend Master!";
  }
  else if (score >= 8) {
    resultMessage.textContent = "Excellent! Great Job!";
  }
  else if (score >= 6) {
    resultMessage.textContent = "Good Work! Keep Improving!";
  }
  else if (score >= 4) {
    resultMessage.textContent = "Nice Try! Practice More!";
  }
  else {
    resultMessage.textContent = "Keep Practicing! You'll Get Better!";
  }
}

// ===== Restart Quiz =====
restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;

  scoreEl.textContent = `Score: 0`;

  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});
