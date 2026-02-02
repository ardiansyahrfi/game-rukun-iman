// ===============================
// DATA SOAL
// ===============================
const questions = [
  {
    image: "assets/iman 1.png",
    answer: "Allah",
    feedback: "MasyaAllah! Sholat adalah bentuk iman kepada Allah 💚"
  },
  {
    image: "assets/iman 2.png",
    answer: "Malaikat",
    feedback: "Benar! Malaikat selalu taat dan mencatat amal kita ✨"
  },
  {
    image: "assets/iman 3.png",
    answer: "Kitab",
    feedback: "Hebat! Al-Qur’an adalah kitab petunjuk hidup 📖"
  }
];

// ===============================
// STATE
// ===============================
let index = 0;

// ===============================
// ELEMENT
// ===============================
const imgEl = document.getElementById("gameImage");
const currentEl = document.getElementById("current");
const feedbackEl = document.getElementById("feedback");
const buttons = document.querySelectorAll(".option-btn");
const retryBtn = document.getElementById("retryBtn");
const finishBox = document.getElementById("finishBox");

// ===============================
// LOAD SOAL
// ===============================
function loadQuestion() {
  const q = questions[index];

  imgEl.src = q.image;
  imgEl.alt = "Gambar soal " + (index + 1);
  currentEl.textContent = index + 1;
  feedbackEl.textContent = "";

  retryBtn.hidden = true;

  // ⛔ PENTING: finish box SELALU disembunyikan
  finishBox.hidden = true;

  buttons.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}

// ===============================
// CEK JAWABAN
// ===============================
function checkAnswer(btn, answer) {
  const q = questions[index];
  buttons.forEach(b => b.disabled = true);

  if (answer === q.answer) {
    btn.classList.add("correct");
    feedbackEl.textContent = q.feedback;

    setTimeout(() => {

      // JIKA SOAL TERAKHIR (SOAL KE-3)
      if (index === questions.length - 1) {
        finishLevel();
      } else {
        // lanjut ke soal berikutnya
        index++;
        loadQuestion();
      }

    }, 1000);

  } else {
    btn.classList.add("wrong");
    feedbackEl.textContent = "Coba lagi ya 😊";
    retryBtn.hidden = false;
  }
}

// ===============================
// ULANGI SOAL
// ===============================
function retryQuestion() {
  retryBtn.hidden = true;
  feedbackEl.textContent = "";

  buttons.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove("wrong");
  });
}

// ===============================
// SELESAI LEVEL (HANYA SOAL KE-3)
// ===============================
function finishLevel() {
  // unlock level 2
  localStorage.setItem("level1Done", "true");

  feedbackEl.textContent =
    "🎉 MasyaAllah! Kamu menyelesaikan Level 1!";

  // ✅ BARU DI SINI finish box ditampilkan
  finishBox.hidden = false;
}

// ===============================
// NAVIGATION
// ===============================
function goHome() {
  localStorage.setItem("level1Done", "true");
  window.location.href = "index.html";
}

function goLevel2() {
  window.location.href = "level2.html";
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadQuestion);
