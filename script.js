const quizData = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighText Machine Language", correct: false },
      { text: "Hyperlinks and Text Mark Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which one is used for styling a website?",
    answers: [
      { text: "JavaScript", correct: false },
      { text: "CSS", correct: true },
      { text: "HTML", correct: false },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "What does JavaScript mainly do?",
    answers: [
      { text: "Makes websites interactive", correct: true },
      { text: "Stores data permanently", correct: false },
      { text: "Only creates website layouts", correct: false },
      { text: "Only changes colours", correct: false }
    ]
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

nextBtn.style.display = "none";

function loadQuestion() {
  feedbackEl.textContent = "";
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";

  const currentQuestion = quizData[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer.text;

    btn.addEventListener("click", () => {
      checkAnswer(answer.correct);
    });

    answersEl.appendChild(btn);
  });
}

function checkAnswer(isCorrect) {
  const allButtons = answersEl.querySelectorAll("button");
  allButtons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    feedbackEl.textContent = "✅ Correct!";
    score++;
  } else {
    feedbackEl.textContent = "❌ Wrong!";
  }

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionEl.textContent = "Quiz finished!";
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";

  scoreEl.textContent = `Your score: ${score} / ${quizData.length}`;
}

loadQuestion();