
const totalQuestions = 15;
const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
const submitBtn = document.getElementById("submitBtn");



submitBtn.addEventListener("click", () => {
  
  for (let key in scores) scores[key] = 0;

  
  for (let i = 1; i <= totalQuestions; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (!selected) {
      alert(`Please answer all ${totalQuestions} questions.`);
      return;
    }
    scores[selected.value]++;
  }

  
  const type =
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P");

  
  localStorage.setItem("mbtiType", type);

  let history = JSON.parse(localStorage.getItem("mbtiHistory") || "[]");
  history.push({
    type,
    date: new Date().toISOString(),
  });
  localStorage.setItem("mbtiHistory", JSON.stringify(history));
  window.location.href = "result.html";
});


const modal = document.getElementById("settingsModal");
const btn = document.getElementById("settingsBtn");
const closeBtn = document.getElementById("closeModal");

btn.onclick = () => (modal.style.display = "flex");
closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};


const toggle = document.getElementById("darkModeToggle");


if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", toggle.checked);
  localStorage.setItem("darkMode", toggle.checked); 
});


const questionButtons = document.querySelectorAll(".q-btn");

function updatePageButtons() {
  questionButtons.forEach((btn) => {
    const qNum = btn.getAttribute("data-q");
    const answered = document.querySelector(`input[name="q${qNum}"]:checked`);
    if (answered) btn.classList.add("active");
    else btn.classList.remove("active");
  });
}


document.querySelectorAll("input[type=radio]").forEach((radio) => {
  radio.addEventListener("change", updatePageButtons);
});


questionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const qNum = btn.getAttribute("data-q");
    const question = document.getElementById(`question${qNum}`);
    if (question) {
      question.scrollIntoView({ behavior: "smooth" });
    }
  });
});


updatePageButtons();
