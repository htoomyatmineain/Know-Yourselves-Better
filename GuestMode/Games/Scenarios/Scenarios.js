let currentQuestionIndex = 0;
let score = 0;
const scenarioNodeList = document.querySelectorAll('.scenario-card');
const scenarios = Array.from(scenarioNodeList);

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
shuffle(scenarios)
const quizScenariosParent = scenarios[0]?.parentElement;
if (quizScenariosParent) {
  scenarios.forEach(card => quizScenariosParent.appendChild(card));
}
const questionCounter = document.getElementById('question-counter');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const resultScreen = document.getElementById('result-screen');
const quizContainer = document.getElementById('quiz-scenarios');
const scoreDisplay = document.getElementById('score-display');
const feedbackText = document.getElementById('feedback-text');
const pageNumbers = document.getElementById("pageNumbers");

const userAnswers = new Array(scenarios.length).fill(null);


scenarios.forEach((_, index) => {
  const btn = document.createElement("button");
  btn.textContent = index + 1;
  btn.classList.add("page-btn", "unanswered");
  btn.addEventListener("click", () => {
    currentQuestionIndex = index;
    showQuestion(currentQuestionIndex);
  });
  pageNumbers.appendChild(btn);
});


function showQuestion(index) {
  scenarios.forEach(card => card.classList.remove('active'));
  scenarios[index].classList.add('active');

  questionCounter.textContent = `Question ${index + 1} of ${scenarios.length}`;


  prevButton.disabled = index === 0;

  nextButton.disabled = userAnswers[index] === null;

  nextButton.textContent = index === scenarios.length - 1 ? 'Finish' : 'Next';

  [...pageNumbers.children].forEach((btn, i) => {
    btn.classList.remove("active");
    if (i === index) btn.classList.add("active");
  });

  const currentCard = scenarios[index];
  const buttons = currentCard.querySelectorAll('.option-button');
  const correctAnswer = currentCard.getAttribute('data-correct-answer');

  buttons.forEach(btn => {
    btn.disabled = userAnswers[index] !== null; 
    btn.classList.remove('correct', 'incorrect');

    if (userAnswers[index] === btn.textContent) {
      btn.classList.add(userAnswers[index] === correctAnswer ? 'correct' : 'incorrect');
    }

    
    if (userAnswers[index] !== null && btn.textContent === correctAnswer) {
      btn.classList.add('correct');
    }
  });
}

function selectAnswer(button, selectedAnswer) {
  const currentCard = button.closest('.scenario-card');
  const correctAnswer = currentCard.getAttribute('data-correct-answer');
  const buttons = currentCard.querySelectorAll('.option-button');

  buttons.forEach(btn => {
    btn.disabled = true;
    btn.classList.remove('correct', 'incorrect');
  });

  
  if (selectedAnswer === correctAnswer) {
    button.classList.add('correct');
    pageNumbers.children[currentQuestionIndex].classList.remove("unanswered");
    pageNumbers.children[currentQuestionIndex].classList.add("correct");
  } else {
    button.classList.add('incorrect');
    pageNumbers.children[currentQuestionIndex].classList.remove("unanswered");
    pageNumbers.children[currentQuestionIndex].classList.add("wrong");

    
    buttons.forEach(btn => {
      if (btn.textContent === correctAnswer) {
        btn.classList.add('correct');
      }
    });
  }

  userAnswers[currentQuestionIndex] = selectedAnswer;

  nextButton.disabled = false;
}

function changeQuestion(direction) {
  const currentButtons = scenarios[currentQuestionIndex].querySelectorAll('.option-button');
  currentButtons.forEach(btn => btn.disabled = false);

  if (direction === 1 && currentQuestionIndex === scenarios.length - 1) {
    calculateScore();
    showResult();
    return;
  }

  currentQuestionIndex += direction;
  showQuestion(currentQuestionIndex);
}

function calculateScore() {
  score = 0;
  userAnswers.forEach((answer, index) => {
    const correctAnswer = scenarios[index].getAttribute('data-correct-answer');
    if (answer === correctAnswer) score++;
  });
}

function showResult() {
  quizContainer.style.display = 'none';
  document.querySelector('.navigation-buttons').style.display = 'none';
  questionCounter.style.display = 'none';
  resultScreen.style.display = 'block'; 

  scoreDisplay.textContent = `${score} / ${scenarios.length}`;

  feedbackText.textContent =
    score === scenarios.length ? "You're an MBTI master! 🏆" :
      score >= scenarios.length * 0.7 ? "Great job! 🎉" :
        "Keep going! You're learning. 👍";
}

function playAgain() {
  score = 0;
  currentQuestionIndex = 0;
  userAnswers.fill(null);

  resultScreen.style.display = 'none';

  quizContainer.style.display = 'block';
  document.querySelector('.navigation-buttons').style.display = 'flex';
  questionCounter.style.display = 'block';

  scenarios.forEach(card => {
    card.classList.remove('active');
    const buttons = card.querySelectorAll('.option-button');
    buttons.forEach(btn => {
      btn.disabled = false;      
      btn.classList.remove('correct', 'incorrect'); 
    });
  });

  
  scenarios[0].classList.add('active');


  prevButton.disabled = true;
  nextButton.disabled = true;
  nextButton.textContent = 'Next';

  
  questionCounter.textContent = `Question 1 of ${scenarios.length}`;

  
  [...pageNumbers.children].forEach((btn, i) => {
    btn.classList.remove("active", "correct", "wrong");
    btn.classList.add("unanswered");
  });
  pageNumbers.children[0].classList.add("active");
}




// Settings Handling
const settingsBox = document.getElementById("settingsBox");
const settingsBtn = document.getElementById("settingsBtn");
const closeSettings = document.getElementById("closeSettings");
const darkModeToggle = document.getElementById("darkModeToggle");
let gamePaused = false;

settingsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsBox.style.display = settingsBox.style.display === "flex" ? "none" : "flex";
  gamePaused = settingsBox.style.display === "flex";
});

closeSettings.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsBox.style.display = "none";
  gamePaused = false;
});

document.addEventListener("click", () => {
  settingsBox.style.display = "none";
  gamePaused = false;
});

settingsBox.addEventListener("click", (e) => e.stopPropagation());

darkModeToggle.addEventListener("change", (e) => {
  document.body.classList.toggle("dark", e.target.checked);
});

// Initialize first question
document.addEventListener('DOMContentLoaded', () => {
  showQuestion(currentQuestionIndex);
});