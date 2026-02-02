// ===============================
// DATA SOAL LEVEL 3
// ===============================
const questions = [
  {
    text: "Malaikat selalu taat kepada Allah.",
    answer: true,
    feedback: "Benar! Malaikat tidak pernah membangkang perintah Allah ✨"
  },
  {
    text: "Berbuat jujur adalah perilaku yang buruk.",
    answer: false,
    feedback: "Benar! Jujur adalah akhlak yang baik 💚"
  },
  {
    text: "Al-Qur’an adalah kitab suci umat Islam.",
    answer: true,
    feedback: "MasyaAllah! Al-Qur’an adalah petunjuk hidup kita 📖"
  }
];

// ===============================
// STATE
// ===============================
let index = 0;

// ===============================
// ELEMENT
// ===============================
const questionEl = document.getElementById("questionText");
const currentEl = document.getElementById("current");
const feedbackEl = document.getElementById("feedback");
const retryBtn = document.getElementById("retryBtn");
const finishBox = document.getElementById("finishBox");
const optionButtons = document.querySelectorAll(".option-btn");

// ===============================
// LOAD SOAL
// ===============================
function loadQuestion() {
  const q = questions[index];

  currentEl.textContent = index + 1;
  questionEl.textContent = q.text;
  feedbackEl.textContent = "";

  retryBtn.hidden = true;
  finishBox.hidden = true;

  optionButtons.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}

// ===============================
// CEK JAWABAN
// ===============================
function checkAnswer(userAnswer) {
  const q = questions[index];
  optionButtons.forEach(btn => btn.disabled = true);

  const correctBtn =
    userAnswer === true
      ? optionButtons[0]
      : optionButtons[1];

  if (userAnswer === q.answer) {
    correctBtn.classList.add("correct");
    feedbackEl.textContent = q.feedback;

    setTimeout(() => {
      if (index === questions.length - 1) {
        finishLevel();
      } else {
        index++;
        loadQuestion();
      }
    }, 900);

  } else {
    correctBtn.classList.add("wrong");
    feedbackEl.textContent = "Coba pikirkan lagi ya 😊";
    retryBtn.hidden = false;
  }
}

// ===============================
// ULANGI SOAL
// ===============================
function retryQuestion() {
  retryBtn.hidden = true;
  loadQuestion();
}

// ===============================
// SELESAI LEVEL 3
// ===============================
function finishLevel() {
  localStorage.setItem("level3Done", "true");

  feedbackEl.textContent =
    "🎉 MasyaAllah! Kamu menyelesaikan semua level!";

  finishBox.hidden = false;
}

// ===============================
// NAVIGATION
// ===============================
function goHome() {
  window.location.href = "index.html";
}

function restartGame() {
  index = 0;
  loadQuestion();
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadQuestion);
