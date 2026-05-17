// ====== Global Variables ======
let currentQuestionIndex = 0;
let score = 0;
const celebrities = document.querySelectorAll('.celebrity-card');
const questionCounter = document.getElementById('question-counter');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const resultScreen = document.getElementById('result-screen');
const quizContainer = document.getElementById('quiz-scenarios');
const scoreDisplay = document.getElementById('score-display');
const feedbackText = document.getElementById('feedback-text');

const userAnswers = new Array(celebrities.length).fill(null);


const settingsBox = document.getElementById("settingsBox");
const settingsBtn = document.getElementById("settingsBtn");
const closeSettings = document.getElementById("closeSettings");
const resumeGameBtn = document.getElementById("resumeGameBtn");
const darkModeToggle = document.getElementById("darkModeToggle");
const pageNumbers = document.getElementById("pageNumbers");

let gamePaused = false;

function getCorrectAnswer(celebrityName) {
    switch (celebrityName) {
        case "Taylor Swift": return "ESFJ";
        case "Ronaldo": return "ESFP";
        case "Jisoo": return "ISTP";
        case "Leonardo DiCaprio": return "ESFP";
        case "Lee Minho": return "ENTP";
        case "Angelina Jolie": return "INFJ";
        case "Jackie Chan": return "ESTP";
        case "Jungkook": return "ISFP";
        case "Neymar": return "ESFP";
        case "Cardi B": return "ESFP";
        case "Kendall Jenner": return "ESTJ";
        case "Donald Trump": return "ESTP";
        case "Princess Leonor": return "ISFJ";
        case "Justin Bieber": return "ESFP";
        case "Ariana Grande": return "ESFJ";
        default: return null;
    }
}
function showQuestion(index) {
    
    celebrities.forEach(card => card.classList.remove('active'));
    celebrities[index].classList.add('active');

    questionCounter.textContent = `Question ${index + 1} of ${celebrities.length}`;

    
    prevButton.disabled = index === 0;

    
    if (userAnswers[index] === null) {
        nextButton.disabled = true;
    } else {
        nextButton.disabled = false;
    }

    
    nextButton.textContent = index === celebrities.length - 1 ? 'Finish' : 'Next';

    const currentCard = celebrities[index];
    const buttons = currentCard.querySelectorAll('.option-button');
    const correctAnswer = getCorrectAnswer(currentCard.dataset.celebrity);
    buttons.forEach(button => {
        button.classList.remove('correct', 'incorrect');
        
        if (userAnswers[index] !== null && button.textContent === correctAnswer) {
            button.classList.add('correct');
        }
    
        if (userAnswers[index] !== null && button.textContent === userAnswers[index] && userAnswers[index] !== correctAnswer) {
            button.classList.add('incorrect');
        }

        button.disabled = userAnswers[index] !== null;
    });


    updatePageButtons(index);
}


function changeQuestion(direction) {
    const nextIndex = currentQuestionIndex + direction;

    
    if (nextIndex >= celebrities.length) {
        showResults(); 
        return;
    }

    
    if (nextIndex < 0) return;

    currentQuestionIndex = nextIndex;
    showQuestion(currentQuestionIndex);
}



function selectAnswer(button, selectedAnswer) {
    const currentCard = celebrities[currentQuestionIndex];
    const correctAnswer = getCorrectAnswer(currentCard.dataset.celebrity);

    
    userAnswers[currentQuestionIndex] = selectedAnswer;

    
    const buttons = currentCard.querySelectorAll('.option-button');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove('correct', 'incorrect');
        if (btn.textContent === correctAnswer) btn.classList.add('correct');
        if (btn.textContent === selectedAnswer && selectedAnswer !== correctAnswer) {
            btn.classList.add('incorrect');
        }
    });


    nextButton.disabled = false;
}

function showResults() {
    quizContainer.style.display = 'none';
    document.querySelector('.navigation-buttons').style.display = 'none';


    score = userAnswers.reduce((acc, ans, i) => {
        return ans === getCorrectAnswer(celebrities[i].dataset.celebrity) ? acc + 1 : acc;
    }, 0);

    scoreDisplay.textContent = `${score} / ${celebrities.length}`;

    
    feedbackText.textContent = `You got ${score} out of ${celebrities.length} correct!`;

    
    resultScreen.style.display = 'block';
}

function playAgain() {
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.fill(null);
    resultScreen.style.display = 'none';
    quizContainer.style.display = 'block';
    document.querySelector('.navigation-buttons').style.display = 'flex';
    showQuestion(currentQuestionIndex);
}

function exitQuiz() {
    window.close(); 
}



function createPageButtons() {
    pageNumbers.innerHTML = '';
    for (let i = 0; i < celebrities.length; i++) {
        const btn = document.createElement('button');
        btn.classList.add('page-btn');
        btn.textContent = i + 1;
        btn.addEventListener('click', () => {
            currentQuestionIndex = i;
            showQuestion(currentQuestionIndex);
        });
        pageNumbers.appendChild(btn);
    }
}


function updatePageButtons(activeIndex) {
    const buttons = pageNumbers.querySelectorAll('.page-btn');
    buttons.forEach((btn, idx) => {
        btn.classList.remove('active', 'correct', 'wrong');

        
        const userAns = userAnswers[idx];
        if (userAns !== null) {
            const correctAnswer = getCorrectAnswer(celebrities[idx].dataset.celebrity);
            if (userAns === correctAnswer) {
                btn.classList.add('correct');
            } else {
                btn.classList.add('wrong');
            }
        }

        
        if (idx === activeIndex) {
            btn.classList.add('active');
        }
    });
}


darkModeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark', darkModeToggle.checked);
});


settingsBtn.addEventListener('click', () => settingsBox.style.display = 'flex');
closeSettings.addEventListener('click', () => settingsBox.style.display = 'none');


createPageButtons();
showQuestion(currentQuestionIndex);


function showResults() {

    quizContainer.style.display = 'none';
    resultScreen.style.display = 'block';


    prevButton.style.display = 'none';
    nextButton.style.display = 'none';


    score = userAnswers.reduce((acc, answer, idx) => {
        return acc + (answer === getCorrectAnswer(celebrities[idx].dataset.celebrity) ? 1 : 0);
    }, 0);

    scoreDisplay.textContent = `${score} / ${celebrities.length}`;

    
    let percent = (score / celebrities.length) * 100;
    if (percent === 100) feedbackText.textContent = "Perfect score! You know your celebrities well!";
    else if (percent >= 70) feedbackText.textContent = "Great job! You got most of them right!";
    else if (percent >= 40) feedbackText.textContent = "Not bad, but you could improve!";
    else feedbackText.textContent = "Keep trying! You'll get better!";
}


function playAgain() {
    // Reset
    userAnswers.fill(null);
    currentQuestionIndex = 0;
    quizContainer.style.display = 'block';
    resultScreen.style.display = 'none';
    showQuestion(currentQuestionIndex);
}

function exitQuiz() {
    window.close();
}


settingsBtn.addEventListener('click', () => settingsBox.style.display = 'flex');
closeSettings.addEventListener('click', () => settingsBox.style.display = 'none');


darkModeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark', darkModeToggle.checked);
});




function updatePageButtons(activeIndex) {
    const buttons = pageNumbers.querySelectorAll('.page-btn');
    buttons.forEach((btn, idx) => {
        btn.classList.remove('active', 'correct', 'wrong');
        if (idx === activeIndex) btn.classList.add('active');
        const userAns = userAnswers[idx];
        if (userAns !== null) {
            const correct = getCorrectAnswer(celebrities[idx].dataset.celebrity);
            btn.classList.add(userAns === correct ? 'correct' : 'wrong');
        }
    });
}


createPageButtons();
showQuestion(currentQuestionIndex);


function initPageButtons() {
    pageNumbers.innerHTML = '';
    for (let i = 0; i < celebrities.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'page-btn';
        btn.textContent = i + 1;
        btn.addEventListener('click', () => {
            currentQuestionIndex = i;
            showQuestion(i);
        });
        pageNumbers.appendChild(btn);
    }
}


function updatePageButtons(currentIndex) {
    const buttons = pageNumbers.querySelectorAll('.page-btn');
    buttons.forEach((btn, idx) => {
        btn.classList.remove('active', 'correct', 'wrong');
        if (idx === currentIndex) btn.classList.add('active');
        if (userAnswers[idx]) {
            const correctAnswer = getCorrectAnswer(celebrities[idx].getAttribute('data-celebrity'));
            if (userAnswers[idx] === correctAnswer) {
                btn.classList.add('correct');
            } else {
                btn.classList.add('wrong');
            }
        }
    });
}


initPageButtons();
showQuestion(currentQuestionIndex);

// Dark Mode Toggle
darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
});

function playAgain() {
    score = 0;
    userAnswers.fill(null);
    currentQuestionIndex = 0;

    
    resultScreen.style.display = "none";
    quizContainer.style.display = "block";

    
    prevButton.style.display = 'inline-block';
    nextButton.style.display = 'inline-block';

    
    prevButton.disabled = true;
    nextButton.disabled = true;

   
    showQuestion(currentQuestionIndex);

    scoreDisplay.textContent = "";
    feedbackText.textContent = "";
}



function exitQuiz() {

  window.location.href = "index.html";

  
}

