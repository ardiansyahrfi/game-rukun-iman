// ===============================
// DATA SOAL LEVEL 2
// ===============================
const questions = [
  {
    question: "Ali melihat temannya jatuh di sekolah. Apa yang sebaiknya Ali lakukan?",
    options: ["Menolong temannya", "Menertawakan"],
    correct: 0,
    feedback: "MasyaAllah! Menolong teman adalah perbuatan baik 💚"
  },
  {
    question: "Aisyah menemukan dompet di jalan. Apa sikap yang benar?",
    options: ["Mengembalikan ke guru", "Menyimpan sendiri"],
    correct: 0,
    feedback: "Benar! Jujur adalah akhlak yang mulia ✨"
  },
  {
    question: "Saat berbicara dengan orang tua, sikap yang baik adalah...",
    options: ["Berkata sopan dan lembut", "Berteriak"],
    correct: 0,
    feedback: "Hebat! Allah menyukai anak yang sopan 🌸"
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
const optionsBox = document.getElementById("optionsBox");
const currentEl = document.getElementById("current");
const feedbackEl = document.getElementById("feedback");
const retryBtn = document.getElementById("retryBtn");
const finishBox = document.getElementById("finishBox");

// ===============================
// LOAD SOAL
// ===============================
function loadQuestion() {
  const q = questions[index];

  currentEl.textContent = index + 1;
  questionEl.textContent = q.question;
  feedbackEl.textContent = "";

  retryBtn.hidden = true;
  finishBox.hidden = true;
  optionsBox.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, i);
    optionsBox.appendChild(btn);
  });
}

// ===============================
// CEK JAWABAN
// ===============================
function checkAnswer(btn, answerIndex) {
  const q = questions[index];
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => b.disabled = true);

  if (answerIndex === q.correct) {
    btn.classList.add("correct");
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
    btn.classList.add("wrong");
    feedbackEl.textContent = "Coba pilih perilaku yang lebih baik ya 😊";
    retryBtn.hidden = false;
  }
}

// ===============================
// ULANGI
// ===============================
function retryQuestion() {
  retryBtn.hidden = true;
  loadQuestion();
}

// ===============================
// SELESAI LEVEL 2
// ===============================
function finishLevel() {
  localStorage.setItem("level2Done", "true");

  feedbackEl.textContent =
    "🎉 MasyaAllah! Kamu menyelesaikan Level 2!";

  finishBox.hidden = false;
}

// ===============================
// NAVIGATION
// ===============================
function goHome() {
  localStorage.setItem("level2Done", "true");
  window.location.href = "index.html";
}

function goLevel3() {
  window.location.href = "level3.html";
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadQuestion);
