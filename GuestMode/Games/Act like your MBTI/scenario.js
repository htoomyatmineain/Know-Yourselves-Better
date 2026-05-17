 let enteredMBTI = "";
    let currentQuestion = 0;
    let answers = [];
const questions = [
  {
    text: "Relationship Vibes: How would you comfort a friend who just went through a breakup?",
    options: [
      "Crack jokes and lighten the mood ASAP.",
      "Send a super thoughtful, heartfelt message to comfort them.",
      "Give practical tips to help them move on fast.",
      "Take them out for a fun distraction."
    ],
    values: [
      { E:1, I:0, S:1, N:0, T:1, F:0, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 }
    ]
  },
  {
    text: "Social Gatherings: What would you do if you noticed someone standing alone at a party?",
    options: [
      "Invite them to dance with everyone.",
      "Go talk to them one-on-one and connect.",
      "Ignore it; it’s not your problem.",
      "Take selfies with your friends instead."
    ],
    values: [
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:1, N:0, T:1, F:0, J:0, P:1 }
    ]
  },
  {
    text: "Conflict Resolution: How would you handle it if two friends were arguing?",
    options: [
      "Jump in and mediate loudly.",
      "Calmly talk to both sides privately.",
      "Give advice on compromise.",
      "Step back and let them figure it out."
    ],
    values: [
      { E:1, I:0, S:0, N:1, T:1, F:0, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:0, F:1, J:0, P:1 }
    ]
  },
  {
    text: "Work Style: You’re starting a new project. What’s your first step?",
    options: [
      "Jump in and start experimenting.",
      "Make a detailed plan before doing anything.",
      "Talk with teammates and brainstorm ideas.",
      "Do solo research to understand everything first."
    ],
    values: [
      { E:1, I:0, S:1, N:0, T:1, F:0, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 }
    ]
  },
  {
    text: "Decision Making: You’re buying a laptop. What matters most?",
    options: [
      "How it feels to use (design, vibe, comfort).",
      "Specs, performance, and benchmarks.",
      "Recommendations from people you trust.",
      "Price and practicality."
    ],
    values: [
      { E:0, I:1, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 }
    ]
  },
  {
    text: "Weekend Plans: What’s your idea of fun?",
    options: [
      "Hanging out with a big group of friends.",
      "One-on-one deep conversation with someone.",
      "Exploring a new hobby or place solo.",
      "Chilling at home doing your favorite thing."
    ],
    values: [
      { E:1, I:0, S:1, N:0, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 }
    ]
  },
  {
    text: "Group Work: You’re in a team assignment. What’s your role?",
    options: [
      "Leader — you naturally organize people.",
      "Idea generator — you throw out creative thoughts.",
      "Researcher — you dig up the info everyone needs.",
      "Supporter — you keep people motivated."
    ],
    values: [
      { E:1, I:0, S:0, N:1, T:1, F:0, J:1, P:0 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 }
    ]
  },
  {
    text: "Daily Routine: Do you prefer...",
    options: [
      "Sticking to a strict schedule.",
      "Going with the flow and being flexible.",
      "A mix of both depending on the day.",
      "No routine at all — I hate rules."
    ],
    values: [
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:0, F:1, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:1, F:0, J:0, P:1 }
    ]
  },
  {
    text: "Problem Solving: You’re faced with a tough challenge. What’s your instinct?",
    options: [
      "Think it through logically step by step.",
      "Trust your gut and intuition.",
      "Ask others for advice.",
      "Experiment until something works."
    ],
    values: [
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:1, I:0, S:1, N:0, T:1, F:0, J:0, P:1 }
    ]
  },
  {
    text: "Learning Style: You understand best when...",
    options: [
      "You see real-world examples.",
      "You imagine abstract theories and possibilities.",
      "You take notes and organize details.",
      "You discuss it out loud with someone."
    ],
    values: [
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 }
    ]
  },
  {
    text: "Friendship: What do your friends appreciate most about you?",
    options: [
      "You’re always fun and outgoing.",
      "You listen deeply and give advice.",
      "You push them to achieve their goals.",
      "You bring peace and balance to the group."
    ],
    values: [
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:1, N:0, T:0, F:1, J:0, P:1 }
    ]
  },
  {
    text: "Future Dreams: What excites you most?",
    options: [
      "Adventure and new experiences.",
      "Deep emotional connections.",
      "Building something practical and lasting.",
      "Understanding life’s mysteries."
    ],
    values: [
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:0, I:1, S:0, N:1, T:1, F:0, J:0, P:1 }
    ]
  },
  {
    text: "At School/Work: Teachers/bosses describe you as...",
    options: [
      "Talkative and energetic.",
      "Quiet but insightful.",
      "Organized and reliable.",
      "Creative and unpredictable."
    ],
    values: [
      { E:1, I:0, S:1, N:0, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:1, F:0, J:0, P:1 }
    ]
  },
  {
    text: "Travel Style: On vacation, you...",
    options: [
      "Plan the whole itinerary in advance.",
      "Go with the flow and see where life takes you.",
      "Look for social and fun experiences.",
      "Seek meaningful cultural or spiritual moments."
    ],
    values: [
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 }
    ]
  },
  {
    text: "Personal Growth: You’re trying to improve yourself. What’s your focus?",
    options: [
      "Becoming more disciplined and structured.",
      "Opening up to new ideas and experiences.",
      "Strengthening emotional intelligence.",
      "Sharpening logical and critical thinking."
    ],
    values: [
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 },
      { E:1, I:0, S:0, N:1, T:0, F:1, J:0, P:1 },
      { E:0, I:1, S:0, N:1, T:0, F:1, J:1, P:0 },
      { E:0, I:1, S:1, N:0, T:1, F:0, J:1, P:0 }
    ]
  }
];



    function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

 function startGame(){
  enteredMBTI = (document.getElementById("mbtiInput").value || "").toUpperCase().trim();
  if(!/^[EI][NS][FT][JP]$/.test(enteredMBTI)){
    alert("Please enter a valid MBTI (e.g., INFJ, ENTP).");
    return;
  }
  initPageNav();

  currentQuestion = 0;
  answers = [];

  const container = document.getElementById('gameContainer');
  container.classList.add("fullpage");  
  container.innerHTML = renderQuestion();
}
function renderQuestion() {
  const step = currentQuestion + 1;
  const stepPct = Math.round((step - 1) / questions.length * 100);
  const q = questions[currentQuestion];

  let html = `
    <div class="quiz-inner">
      <div class="quiz-top">
        <div>Question ${step} / ${questions.length}</div>
        <div style="flex:1; margin-left:10px;">
          <div class="quiz-meter"><div class="quiz-meter-fill" style="width:${stepPct}%;"></div></div>
        </div>
      </div>

      <div class="question">${q.text}</div>
      <div class="options">`;

  q.options.forEach((opt, i) => {
    const selected = answers[currentQuestion] === i ? "selected" : "";
    html += `<button class="${selected}" onclick="selectOption(${i}); updateNavButtons();" id="opt${i}">${opt}</button>`;
  });

  html += `</div>
    <div class="nav-buttons" style="display:flex; justify-content:space-between;">
      <button class="btn subtle" id="prevBtn" onclick="prevQ()">Previous</button>
      <button class="btn" id="nextBtn" onclick="${currentQuestion < questions.length-1 ? "nextQ()" : "submitGame()"}">Next</button>
    </div>
  </div>`;

  setTimeout(updateNavButtons, 0); 
  return html;
}

function initPageNav() {
  const container = document.getElementById("pageNavContainer");
  container.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = i + 1; 
    btn.className = "page-button";
    btn.onclick = () => {
      currentQuestion = i;
      document.getElementById('gameContainer').innerHTML = renderQuestion();
      updatePageNav();
    };
    container.appendChild(btn);
  }
  updatePageNav();
}

function updatePageNav() {
  const container = document.getElementById("pageNavContainer");
  const buttons = container.querySelectorAll("button");
  buttons.forEach((btn, index) => {
    btn.classList.toggle("current", index === currentQuestion);
    btn.classList.toggle("answered", answers[index] !== undefined);
  });
}


// New helper to enable/disable buttons correctly
function updateNavButtons() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (prevBtn) prevBtn.disabled = currentQuestion === 0;
  if (nextBtn) nextBtn.disabled = answers[currentQuestion] === undefined;
}
function updatePageNav() {
  const container = document.getElementById("pageNavContainer");
  const buttons = container.querySelectorAll("button");
  buttons.forEach((btn, index) => {
    
    if (answers[index] !== undefined) {
      btn.classList.add("answered");
    } else {
      btn.classList.remove("answered");
    }

    
    if (index === currentQuestion) {
      btn.classList.add("active");
      btn.style.outline = "3px solid #2563eb";
      btn.style.zIndex = "2";
    } else {
      btn.classList.remove("active");
      btn.style.outline = "none";
      btn.style.zIndex = "1";
    }
  });
}


function selectOption(i){
  answers[currentQuestion] = i;
  const buttons = document.querySelectorAll(".options button");
  buttons.forEach(b => b.classList.remove("selected"));
  const selectedBtn = document.getElementById("opt"+i);
  if(selectedBtn) selectedBtn.classList.add("selected");

  updateNavButtons(); 
  updatePageNav();   
}




    function nextQ(){
      if(answers[currentQuestion] === undefined){ alert("Please choose an option!"); return; }
      currentQuestion++;
      document.getElementById('gameContainer').innerHTML = renderQuestion();
      updatePageNav();
    }


    function prevQ(){
      currentQuestion = Math.max(0, currentQuestion-1);
      document.getElementById('gameContainer').innerHTML = renderQuestion();
      updatePageNav();
    }

    function analyzeTraits(entered, ans){
      const votes = { I:0, E:0, T:0, F:0, J:0, P:0 };
      if(ans[0] === 0) votes.E++; else votes.I++;
      if(ans[1] === 0){ votes.E++; votes.T++; }
      if(ans[1] === 1){ votes.J++; }
      if(ans[1] === 2){ votes.F++; }
      if(ans[1] === 3){ votes.I++; }
      if(ans[2] === 0){ votes.P++; }
      if(ans[2] === 1){ votes.J++; }
      if(ans[2] === 2){ votes.T++; }
      if(ans[2] === 3){ votes.I++; }

      const prefIE = (votes.E > votes.I) ? 'E' : (votes.I > votes.E) ? 'I' : entered[0];
      const prefTF = (votes.T > votes.F) ? 'T' : (votes.F > votes.T) ? 'F' : entered[2];
      const prefJP = (votes.J > votes.P) ? 'J' : (votes.P > votes.J) ? 'P' : entered[3];

      const wrong = [];
      function addMismatch(expected, got){
        const map = {
          'IE': {I:'Extroversion instead of Introversion', E:'Introversion instead of Extroversion'},
          'TF': {T:'Feeling instead of Thinking', F:'Thinking instead of Feeling'},
          'JP': {J:'Perceiving instead of Judging', P:'Judging instead of Perceiving'}
        };
        if(expected==='I' || expected==='E'){ wrong.push(map.IE[got]); }
        else if(expected==='T' || expected==='F'){ wrong.push(map.TF[got]); }
        else if(expected==='J' || expected==='P'){ wrong.push(map.JP[got]); }
      }
      if(entered[0] !== prefIE) addMismatch(entered[0], prefIE);
      if(entered[2] !== prefTF) addMismatch(entered[2], prefTF);
      if(entered[3] !== prefJP) addMismatch(entered[3], prefJP);

      const guess = prefIE + entered[1] + prefTF + prefJP;
      return { wrongTraits: wrong, guessedType: guess };
    }

function clamp(value, min, max) { 
  return Math.min(Math.max(value, min), max); 
}

document.getElementById('gameContainer').classList.remove("fullpage");

const resultImages = {
  INFJ: { lose: "images/INFJ_lose.png", almost: "images/INFJ_almost.png", win: "images/INFJ_win.png" },
  INFP: { lose: "images/INFP_lose.png", almost: "images/INFP_almost.png", win: "images/INFP_win.png" },
  INTJ: { lose: "images/INTJ_lose.png", almost: "images/INTJ_almost.png", win: "images/INTJ_win.png" },
  INTP: { lose: "images/INTP_lose.png", almost: "images/INTP_almost.png", win: "images/INTP_win.png" },
  ENFJ: { lose: "images/ENFJ_lose.png", almost: "images/ENFJ_almost.png", win: "images/ENFJ_win.png" },
  ENFP: { lose: "images/ENFP_lose.png", almost: "images/ENFP_almost.png", win: "images/ENFP_win.png" },
  ENTJ: { lose: "images/ENTJ_lose.png", almost: "images/ENTJ_almost.png", win: "images/ENTJ_win.png" },
  ENTP: { lose: "images/ENTP_lose.png", almost: "images/ENTP_almost.png", win: "images/ENTP_win.png" },
  ISFJ: { lose: "images/ISFJ_lose.png", almost: "images/ISFJ_almost.png", win: "images/ISFJ_win.png" },
  ISFP: { lose: "images/ISFP_lose.png", almost: "images/ISFP_almost.png", win: "images/ISFP_win.png" },
  ISTJ: { lose: "images/ISTJ_lose.png", almost: "images/ISTJ_almost.png", win: "images/ISTJ_win.png" },
  ISTP: { lose: "images/ISTP_lose.png", almost: "images/ISTP_almost.png", win: "images/ISTP_win.png" },
  ESFJ: { lose: "images/ESFJ_lose.png", almost: "images/ESFJ_almost.png", win: "images/ESFJ_win.png" },
  ESFP: { lose: "images/ESFP_lose.png", almost: "images/ESFP_almost.png", win: "images/ESFP_win.png" },
  ESTJ: { lose: "images/ESTJ_lose.png", almost: "images/ESTJ_almost.png", win: "images/ESTJ_win.png" },
  ESTP: { lose: "images/ESTP_lose.png", almost: "images/ESTP_almost.png", win: "images/ESTP_win.png" }
};

let selectedMBTI = null;

function startQuiz(mbti) {
  selectedMBTI = mbti; 
  currentQuestionIndex = 0;
  userAnswers = [];
  showQuestion(0);
  document.getElementById("quiz-container").style.display = "block";
  document.getElementById("mbti-selection").style.display = "none";
}

function retestSameMBTI() {
  if (!enteredMBTI) return; 

  
  currentQuestion = 0;
  answers = [];

 
  document.getElementById('gameContainer').classList.add("fullpage");
  document.getElementById('gameContainer').innerHTML = renderQuestion();
}



function submitGame() {
  if (answers.length < questions.length || answers.some(a => a === undefined)) {
    alert("Please answer all questions before submitting!");
    return;
  }

  // Count letters
  const letters = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  answers.forEach((ans, idx) => {
    const choiceValues = questions[idx].values[ans];
    for (let letter in choiceValues) {
      if (letters.hasOwnProperty(letter)) letters[letter] += choiceValues[letter];
    }
  });

  const totalPerDimension = questions.length;
  const percents = {};
  for (let l in letters) {
    percents[l] = Math.round((letters[l] / totalPerDimension) * 100);
  }

  
  const playerMBTI = [
    percents.E >= percents.I ? 'E' : 'I',
    percents.S >= percents.N ? 'S' : 'N',
    percents.T >= percents.F ? 'T' : 'F',
    percents.J >= percents.P ? 'J' : 'P'
  ].join('');

  
  const entered = enteredMBTI.toUpperCase().split('');
  let matchCount = 0;
  const wrongTraits = [];
  for (let i = 0; i < 4; i++) {
    if (playerMBTI[i] === entered[i]) matchCount++;
    else wrongTraits.push(`${playerMBTI[i]} instead of ${entered[i]}`);
  }

  const percent = Math.round((matchCount / 4) * 100);
  const bubbleLeft = percent;

  
  let resultImage = "";
  if (percent < 30) resultImage = resultImages[enteredMBTI].lose;
  else if (percent < 70) resultImage = resultImages[enteredMBTI].almost;
  else resultImage = resultImages[enteredMBTI].win;

 
  let resultTitle = "", resultScore = "", resultDesc = "";
  if (percent < 30) {
    resultTitle = "😅 You Lose!";
    resultScore = `You act like <b>${enteredMBTI}</b> ${percent}% of the time ❌`;
    resultDesc = `Uh-oh… you said <b>${enteredMBTI}</b><br>But your answers leaned toward <b>${wrongTraits.join(", ") || "different preferences"}</b>.<br>Maybe you’re more like <b>${playerMBTI}</b> in disguise.`;
  } else if (percent < 70) {
    resultTitle = "🤔 Almost There!";
    resultScore = `You act like <b>${enteredMBTI}</b> ${percent}% ⚖️`;
    resultDesc = `Some answers matched, others leaned <b>${wrongTraits.join(", ") || "different traits"}</b>.<br>Try the test again.`;
  } else {
    resultTitle = "🎉 You Win! 🎉";
    resultScore = `You act like <b>${enteredMBTI}</b> ${percent}%`;
    resultDesc = `Woohoo!<br>You’re not just calling yourself ${enteredMBTI}—you truly play like one.`;
  }

 
  document.getElementById('gameContainer').innerHTML = `
    <div class="result-wrap">
      <div class="result-media">
        <img src="${resultImage}" alt="Result">
      </div>
      <div class="result-content">
        <div class="result-title">${resultTitle}</div>
        <div class="result-score">${resultScore}</div>
        <div class="meter">
          <div class="meter-track">
            <div class="meter-fill" style="width:${percent}%;"></div>
            <div class="meter-bubble" style="left:calc(${bubbleLeft}%);">${percent}%</div>
          </div>
          <div class="meter-labels"></div>
        </div>
        <div class="result-description">${resultDesc}</div>
        <div class="cta-row">
          <button class="btn" onclick="location.reload()">Play Again</button>
          <button class="btn subtle" onclick="retestSameMBTI()">Retest with same MBTI</button>

        </div>
      </div>
    </div>
  `;
}

 
  [...pageNumbers.children].forEach((btn, i) => {
    btn.classList.remove("active");
    if (i === index) btn.classList.add("active");
  });

 // Dark mode toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function toggleSettings() {
  const panel = document.getElementById("settingsPanel");
  panel.classList.toggle("active");
  if (panel.classList.contains("active")) {
    renderSettingsPageNav();
    updatePageNav();  
  }
}

const pageNumbers = document.getElementById("pageNumbers");
const pageButtons = pageNumbers.children;
let currentQuestionIndex = 0;

function showQuestion(index) {
  
  [...pageButtons].forEach((btn, i) => {
    btn.classList.remove("active");
    if (i === index) btn.classList.add("active");
  });

  
  console.log(`Showing question ${index + 1}`);
}


[...pageNavContainer].forEach((btn, i) => {
  btn.addEventListener("click", () => {
    currentQuestionIndex = i;
    showQuestion(currentQuestionIndex);
  });
});

document.getElementById("next-button")?.addEventListener("click", () => {
  if (currentQuestionIndex < pageButtons.length - 1) {
    currentQuestionIndex++;
    showQuestion(currentQuestionIndex);
  }
});

document.getElementById("prev-button")?.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion(currentQuestionIndex);
  }
});


showQuestion(currentQuestionIndex);




function closeSettings() { document.getElementById("settingsPanel").classList.remove("active"); }
function renderSettingsPageNav() {
  const container = document.getElementById("pageNavContainer");
  container.innerHTML = "";

  for (let i = 0; i < questions.length; i++) {
    const btn = document.createElement("button");
    btn.textContent = i + 1;

    
    if (answers[i] !== undefined) btn.classList.add("answered");

    btn.onclick = () => {
      currentQuestion = i;
      document.getElementById("gameContainer").innerHTML = renderQuestion();
      closeSettings();
    };

    container.appendChild(btn);
  }
}

function goToPage(pageIndex) {
  
  document.querySelectorAll('#pageNavContainer button').forEach(btn => {
    btn.classList.remove('current');
  });

  
  const currentBtn = document.querySelector(`#pageNavContainer button[data-index='${pageIndex}']`);
  currentBtn.classList.add('current');

  
  currentQuestion = pageIndex;
  showQuestion(currentQuestion);
}


const totalQuestions = 15;
const pageNavContainer = document.getElementById('pageNavContainer');
const userAnswers = Array(totalQuestions).fill(null); 


for (let i = 0; i < totalQuestions; i++) {
  const btn = document.createElement('button');
  btn.classList.add('page-btn');
  btn.dataset.index = i;
  btn.textContent = i + 1;
  pageNavContainer.appendChild(btn);
}


function answerQuestion(questionIndex, answer) {
  userAnswers[questionIndex] = answer;
  updatePageOutline();
}

// Update outline for all answered questions
function updatePageOutline() {
  const pageButtons = document.querySelectorAll('.page-btn');
  pageButtons.forEach((btn, idx) => {
    if (userAnswers[idx] !== null) {
      btn.classList.add('active'); 
    } else {
      btn.classList.remove('active'); 
    }
  });
}

// Jump to specific question
function jumpTo(index) {
  if (index < 0 || index >= questions.length) return;
  currentQuestion = index;
  document.getElementById("gameContainer").innerHTML = renderQuestion();
  toggleSettings();
}

    function goHome(){ location.reload(); }
    function toggleDarkMode(){ document.body.classList.toggle("dark-mode"); }
  