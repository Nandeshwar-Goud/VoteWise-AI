// State Management
const state = {
  userData: {
    age: null,
    registered: null,
    voterId: null,
    booth: null,
    docs: null
  },
  onboardingStep: 0,
  score: 0,
  status: 'Not Ready',
  chatHistory: []
};

const questions = [
  { key: 'age', text: 'Are you 18 years or older?', desc: 'You must be at least 18 years old to be eligible to vote.', type: 'boolean' },
  { key: 'registered', text: 'Are you registered to vote?', desc: 'You need to be on the electoral roll.', type: 'boolean' },
  { key: 'voterId', text: 'Do you have a Voter ID (EPIC) card?', desc: 'This is the standard ID for voting.', type: 'boolean' },
  { key: 'booth', text: 'Do you know your polling booth location?', desc: 'This is where you go to cast your vote.', type: 'boolean' },
  { key: 'docs', text: 'Do you have your identity documents ready?', desc: 'Necessary if you need to register or vote without EPIC.', type: 'boolean' }
];

// DOM Elements
const views = {
  home: document.getElementById('home-view'),
  howToVote: document.getElementById('how-to-vote-view'),
  registration: document.getElementById('registration-view'),
  quiz: document.getElementById('quiz-view'),
  map: document.getElementById('map-view'),
  dates: document.getElementById('dates-view'),
  parliament: document.getElementById('parliament-view'),
  states: document.getElementById('states-view'),
  president: document.getElementById('president-view'),
  translate: document.getElementById('translate-view'),
  updates: document.getElementById('updates-view'),
  onboarding: document.getElementById('onboarding-view'),
  dashboard: document.getElementById('dashboard-view')
};

window.switchView = function(viewName) {
  Object.values(views).forEach(v => {
    if (v) {
      v.classList.remove('active');
      v.classList.add('hidden');
    }
  });
  if (views[viewName]) {
    views[viewName].classList.remove('hidden');
    views[viewName].classList.add('active');
  }

  // Update navbar active state
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  if (viewName === 'home') {
    document.querySelectorAll('.nav-item')[0].classList.add('active');
  } else if (viewName === 'howToVote') {
    document.querySelectorAll('.nav-item')[1].classList.add('active');
  } else if (viewName === 'onboarding' || viewName === 'dashboard') {
    document.querySelectorAll('.nav-item')[2].classList.add('active');
  } else if (viewName === 'registration') {
    document.querySelectorAll('.nav-item')[3].classList.add('active');
  } else if (viewName === 'quiz') {
    document.querySelectorAll('.nav-item')[4].classList.add('active');
  } else if (viewName === 'map') {
    document.querySelectorAll('.nav-item')[5].classList.add('active');
  } else if (viewName === 'dates') {
    document.querySelectorAll('.nav-item')[6].classList.add('active');
  } else if (viewName === 'parliament') {
    document.querySelectorAll('.nav-item')[7].classList.add('active');
  } else if (viewName === 'states') {
    document.querySelectorAll('.nav-item')[8].classList.add('active');
  } else if (viewName === 'president') {
    document.querySelectorAll('.nav-item')[9].classList.add('active');
  } else if (viewName === 'translate') {
    document.querySelectorAll('.nav-item')[10].classList.add('active');
  } else if (viewName === 'updates') {
    document.querySelectorAll('.nav-item')[11].classList.add('active');
  }
};

const ui = {
  questionText: document.getElementById('question-text'),
  questionDesc: document.getElementById('question-desc'),
  progressFill: document.getElementById('onboarding-progress'),
  scoreCircle: document.getElementById('score-circle'),
  scoreValue: document.getElementById('score-value'),
  statusLabel: document.getElementById('status-label'),
  stepsList: document.getElementById('steps-list'),
  widget: document.getElementById('ai-widget'),
  fab: document.getElementById('ai-launcher'),
  minBtn: document.getElementById('minimize-btn'),
  chatForm: document.getElementById('chat-form'),
  chatInput: document.getElementById('chat-input'),
  chatMessages: document.getElementById('chat-messages'),
  maxBtn: document.getElementById('maximize-btn')
};

// Initialize App
function init() {
  updateQuestion();
  setupWidgetListeners();
}

// Onboarding Logic
function updateQuestion() {
  const q = questions[state.onboardingStep];
  ui.questionText.style.animation = 'none';
  ui.questionDesc.style.animation = 'none';
  
  // Trigger reflow
  void ui.questionText.offsetWidth;
  
  ui.questionText.style.animation = 'fadeInDown 0.4s ease-out';
  ui.questionDesc.style.animation = 'fadeInDown 0.5s ease-out';
  
  ui.questionText.innerText = q.text;
  ui.questionDesc.innerText = q.desc;
  
  const progress = (state.onboardingStep / questions.length) * 100;
  ui.progressFill.style.width = `${progress}%`;
}

async function answerQuestion(value) {
  const q = questions[state.onboardingStep];
  state.userData[q.key] = q.key === 'age' ? (value ? 25 : 17) : value; // mock age value based on boolean
  
  state.onboardingStep++;
  
  if (state.onboardingStep >= questions.length) {
    ui.progressFill.style.width = '100%';
    await transitionToDashboard();
  } else {
    updateQuestion();
  }
}

function resetJourney() {
  state.userData = { age: null, registered: null, voterId: null, booth: null, docs: null };
  state.onboardingStep = 0;
  
  switchView('onboarding');
  
  updateQuestion();
}

// Dashboard Logic
async function transitionToDashboard() {
  // Hide onboarding, show dashboard
  switchView('dashboard');
  
  // Fetch Data
  try {
    const [readinessRes, stepsRes] = await Promise.all([
      fetch('/api/readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.userData)
      }),
      fetch('/api/steps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.userData)
      })
    ]);

    const readinessData = await readinessRes.json();
    const stepsData = await stepsRes.json();

    updateDashboardUI(readinessData, stepsData.steps);
    
    // AI Context awareness
    addBotMessage(`I've analyzed your responses. Your readiness score is ${readinessData.score}%. Check out your personalized next steps on the dashboard!`);
    
  } catch (err) {
    console.error("Error fetching data:", err);
  }
}

function updateDashboardUI(readiness, steps) {
  // Store in global state for AI Context
  state.score = readiness.score;
  state.status = readiness.status;
  state.missingSteps = steps.map(s => s.title);

  // Score Animation
  let currentScore = 0;
  const targetScore = readiness.score;
  const duration = 1000;
  const interval = 20;
  const steps_anim = duration / interval;
  const increment = targetScore / steps_anim;
  
  const timer = setInterval(() => {
    currentScore += increment;
    if (currentScore >= targetScore) {
      currentScore = targetScore;
      clearInterval(timer);
    }
    
    ui.scoreValue.innerText = Math.round(currentScore);
    
    // Update SVG Circle (283 is total circumference)
    const dashoffset = 283 - (283 * currentScore) / 100;
    ui.scoreCircle.style.strokeDashoffset = dashoffset;
    
  }, interval);

  // Status Label
  ui.statusLabel.innerText = readiness.status;
  ui.statusLabel.className = 'status-label';
  if (readiness.status === 'Ready') ui.statusLabel.classList.add('status-ready');
  else if (readiness.status === 'Almost Ready') ui.statusLabel.classList.add('status-almost');
  else ui.statusLabel.classList.add('status-not');

  // Steps
  ui.stepsList.innerHTML = '';
  if (steps.length === 0) {
    ui.stepsList.innerHTML = '<p style="text-align:center; color: var(--secondary)">You are all set! 🎉</p>';
  } else {
    steps.forEach((step, index) => {
      const el = document.createElement('div');
      el.className = 'step-item';
      el.style.animationDelay = `${index * 0.1}s`;
      
      let badgeClass = 'badge-low';
      if (step.priority === 'HIGH' || step.priority === 'CRITICAL') badgeClass = 'badge-high';
      else if (step.priority === 'MEDIUM') badgeClass = 'badge-medium';

      el.innerHTML = `
        <div class="step-info">
          <h3>${step.title}</h3>
          <div class="step-badges">
            <span class="badge ${badgeClass}">${step.priority}</span>
            <span class="badge badge-impact">${step.impact}</span>
          </div>
        </div>
      `;
      ui.stepsList.appendChild(el);
    });
  }
}

// Widget Logic
function setupWidgetListeners() {
  ui.minBtn.addEventListener('click', () => {
    ui.widget.classList.add('minimized');
    ui.fab.classList.remove('hidden');
  });

  ui.fab.addEventListener('click', () => {
    ui.fab.classList.add('hidden');
    ui.widget.classList.remove('minimized');
  });

  ui.maxBtn.addEventListener('click', () => {
    ui.widget.classList.toggle('maximized');
    const isMax = ui.widget.classList.contains('maximized');
    ui.maxBtn.innerHTML = isMax 
      ? '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>'
      : '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    
    setTimeout(scrollToBottom, 300);
  });

  ui.chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = ui.chatInput.value.trim();
    if (!msg) return;

    // Build context for the AI
    const context = {
      score: state.score || 0,
      status: state.status || 'Not Ready',
      missing: state.missingSteps || []
    };

    // Hide initial suggestions on first interaction
    const initialSuggestions = document.getElementById('initial-suggestions');
    if (initialSuggestions) initialSuggestions.style.display = 'none';

    ui.chatInput.value = '';
    addUserMessage(msg);
    
    // Create bot message element early for streaming
    const botMsgEl = document.createElement('div');
    botMsgEl.className = 'message ai-msg';
    botMsgEl.style.whiteSpace = 'pre-wrap';
    
    showTypingIndicator();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: msg, 
          context: context,
          history: state.chatHistory 
        })
      });

      removeTypingIndicator();
      ui.chatMessages.appendChild(botMsgEl);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6).trim();
            if (dataStr === '[DONE]') break;
            try {
              const data = JSON.parse(dataStr);
              const content = data.choices[0].delta.content || "";
              accumulatedText += content;
              botMsgEl.innerText = accumulatedText;
              scrollToBottom();
            } catch (e) {}
          }
        }
      }

      // Add to history after full response
      state.chatHistory.push({ role: 'user', content: msg });
      state.chatHistory.push({ role: 'assistant', content: accumulatedText });
      if (state.chatHistory.length > 8) state.chatHistory = state.chatHistory.slice(-8);

    } catch (err) {
      removeTypingIndicator();
      botMsgEl.innerText = "Sorry, I'm having trouble connecting to my server right now.";
    }
  });
}

// Function for quick suggestion chips
async function quickChat(msg) {
  const input = document.getElementById('chat-input');
  const form = document.getElementById('chat-form');
  if (!input || !form) return;
  
  input.value = msg;
  // Trigger form submit
  const submitEvent = new Event('submit', { cancelable: true });
  form.dispatchEvent(submitEvent);
}

function addUserMessage(msg) {
  const el = document.createElement('div');
  el.className = 'message user-msg';
  el.innerText = msg;
  ui.chatMessages.appendChild(el);
  scrollToBottom();
}

function addBotMessage(msg) {
  const el = document.createElement('div');
  el.className = 'message ai-msg';
  // Allow multi-line display for detailed constitutional info
  el.style.whiteSpace = 'pre-wrap';
  el.innerText = msg;
  ui.chatMessages.appendChild(el);
  scrollToBottom();
}

function showTypingIndicator() {
  const el = document.createElement('div');
  el.className = 'typing-indicator';
  el.id = 'typing-indicator';
  el.innerHTML = '<span></span><span></span><span></span>';
  ui.chatMessages.appendChild(el);
  scrollToBottom();
}

function removeTypingIndicator() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function scrollToBottom() {
  ui.chatMessages.scrollTop = ui.chatMessages.scrollHeight;
}

// Run app
window.addEventListener('DOMContentLoaded', init);

// ==========================================
// QUIZ LOGIC
// ==========================================

const quizQuestions = [
  {
    question: "What is the minimum age to be eligible to vote in India?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctAnswer: 1
  },
  {
    question: "What does EVM stand for?",
    options: ["Electronic Voting Machine", "Electoral Validation Method", "Election Verification Module", "Electronic Voter Matrix"],
    correctAnswer: 0
  },
  {
    question: "Which body conducts the elections for the Lok Sabha and State Legislative Assemblies in India?",
    options: ["The Supreme Court of India", "The President of India", "The Election Commission of India", "The Ministry of Home Affairs"],
    correctAnswer: 2
  },
  {
    question: "What is VVPAT?",
    options: ["Voter Verification Process and Tracking", "Voter Verifiable Paper Audit Trail", "Voting Validation Protocol and Testing", "Voter Value Proposition and Targeting"],
    correctAnswer: 1
  },
  {
    question: "Which of the following documents CANNOT be used as proof of identity at the polling booth?",
    options: ["Aadhaar Card", "Driving License", "Ration Card without photograph", "MGNREGA Job Card"],
    correctAnswer: 2
  }
];

let currentQuizIndex = 0;
let quizScore = 0;
let hasAnsweredCurrentQuestion = false;
let userAnswers = [];

// DOM Elements
const quizQuestionNumber = document.getElementById('quiz-question-number');
const quizScoreDisplay = document.getElementById('quiz-score-display');
const quizQuestionText = document.getElementById('quiz-question-text');
const quizOptionsContainer = document.getElementById('quiz-options-container');
const quizQuestionArea = document.getElementById('quiz-question-area');
const quizResultsArea = document.getElementById('quiz-results-area');
const quizFinalScore = document.getElementById('quiz-final-score');
const quizFeedbackMsg = document.getElementById('quiz-feedback-msg');
const quizProgressSection = document.getElementById('quiz-progress-section');

function startQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  userAnswers = [];
  
  quizResultsArea.classList.add('hidden');
  quizQuestionArea.classList.remove('hidden');
  quizProgressSection.classList.remove('hidden');
  
  loadQuizQuestion(currentQuizIndex);
}

function loadQuizQuestion(index) {
  const q = quizQuestions[index];
  hasAnsweredCurrentQuestion = false;
  
  quizQuestionNumber.textContent = `Question ${index + 1} of ${quizQuestions.length}`;
  quizScoreDisplay.textContent = `Score: ${quizScore}`;
  quizQuestionText.textContent = q.question;
  
  quizOptionsContainer.innerHTML = '';
  
  const letters = ['A', 'B', 'C', 'D'];
  
  q.options.forEach((optText, optIndex) => {
    const div = document.createElement('div');
    div.className = 'quiz-option';
    div.setAttribute('data-letter', letters[optIndex]);
    div.textContent = optText;
    
    div.addEventListener('click', () => handleQuizSelection(optIndex, div));
    
    quizOptionsContainer.appendChild(div);
  });
}

function handleQuizSelection(selectedIndex, selectedDiv) {
  if (hasAnsweredCurrentQuestion) return; // Prevent multiple clicks
  hasAnsweredCurrentQuestion = true;
  
  const q = quizQuestions[currentQuizIndex];
  const allOptions = quizOptionsContainer.querySelectorAll('.quiz-option');
  
  // Disable all options
  allOptions.forEach(opt => opt.classList.add('disabled'));
  
  if (selectedIndex === q.correctAnswer) {
    quizScore++;
  }
  
  // Apply a neutral selected state
  selectedDiv.style.background = 'rgba(255, 255, 255, 0.2)';
  selectedDiv.style.borderColor = 'var(--text-main)';
  
  userAnswers.push(selectedIndex);
  
  // Auto-advance quickly since there is no feedback to read
  setTimeout(() => {
    currentQuizIndex++;
    if (currentQuizIndex < quizQuestions.length) {
      loadQuizQuestion(currentQuizIndex);
    } else {
      showQuizResults();
    }
  }, 600);
}

function showQuizResults() {
  quizQuestionArea.classList.add('hidden');
  quizProgressSection.classList.add('hidden');
  quizResultsArea.classList.remove('hidden');
  
  quizFinalScore.textContent = quizScore;
  
  if (quizScore === 5) {
    quizFeedbackMsg.textContent = "Perfect score! You are a true champion of democracy.";
  } else if (quizScore >= 3) {
    quizFeedbackMsg.textContent = "Great job! You have a solid understanding of the Indian election process.";
  } else {
    quizFeedbackMsg.textContent = "Good try! Review the 'How to Vote' and 'Registration' sections to brush up on your knowledge.";
  }

  // Render Detailed Answers
  const detailedAnswersContainer = document.getElementById('quiz-detailed-answers');
  detailedAnswersContainer.innerHTML = ''; // clear old results

  quizQuestions.forEach((q, idx) => {
    const userAnswerIdx = userAnswers[idx];
    const isCorrect = userAnswerIdx === q.correctAnswer;
    
    const div = document.createElement('div');
    div.style.background = 'rgba(255, 255, 255, 0.05)';
    div.style.border = `1px solid ${isCorrect ? 'var(--secondary)' : 'var(--danger)'}`;
    div.style.borderRadius = '0.5rem';
    div.style.padding = '1rem 1.5rem';
    
    let htmlContent = `
      <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Q${idx + 1}: ${q.question}</h4>
      <p style="margin: 0; margin-bottom: 0.5rem; color: ${isCorrect ? 'var(--secondary)' : 'var(--danger)'};">
        <strong>Your Answer:</strong> ${q.options[userAnswerIdx]} ${isCorrect ? '✅' : '❌'}
      </p>
    `;
    
    if (!isCorrect) {
      htmlContent += `
        <p style="margin: 0; color: var(--secondary);">
          <strong>Correct Answer:</strong> ${q.options[q.correctAnswer]}
        </p>
      `;
    }
    
    div.innerHTML = htmlContent;
    detailedAnswersContainer.appendChild(div);
  });
}

// Ensure startQuiz is available globally so it can be called from the HTML onClick handler
window.startQuiz = startQuiz;

// Initialize the quiz when the file loads
startQuiz();

// ==========================================
// ECI MAP LOGIC
// ==========================================

const stateElectionData = [
  // States
  { id: "AP", name: "Andhra Pradesh", seats: 25, fact: "Andhra Pradesh frequently holds simultaneous elections for both the state assembly and the Lok Sabha.", link: "https://ceoandhra.nic.in/", isUT: false },
  { id: "AR", name: "Arunachal Pradesh", seats: 2, fact: "Arunachal Pradesh has polling stations located in extremely remote mountainous regions, sometimes requiring days of trekking by polling officials.", link: "http://ceoarunachal.nic.in/", isUT: false },
  { id: "AS", name: "Assam", seats: 14, fact: "Assam elections often feature unique boat polling stations to reach voters in the riverine islands (char areas) of the Brahmaputra.", link: "https://ceoassam.nic.in/", isUT: false },
  { id: "BR", name: "Bihar", seats: 40, fact: "Elections in Bihar have seen some of the most dynamic political realignments and consistently high political awareness among voters.", link: "http://ceobihar.nic.in/", isUT: false },
  { id: "CT", name: "Chhattisgarh", seats: 11, fact: "Due to left-wing extremism in certain areas, the ECI deploys heavy security and even helicopters to ensure safe voting in Chhattisgarh.", link: "https://ceochhattisgarh.nic.in/", isUT: false },
  { id: "GA", name: "Goa", seats: 2, fact: "Goa was the first state in India to use Electronic Voting Machines (EVMs) across all its assembly constituencies in 1999.", link: "https://ceogoa.nic.in/", isUT: false },
  { id: "GJ", name: "Gujarat", seats: 26, fact: "Gujarat was among the early adopters of EVMs on a large scale and features a special polling booth for a single voter in the Gir forest.", link: "https://ceo.gujarat.gov.in/", isUT: false },
  { id: "HR", name: "Haryana", seats: 10, fact: "Haryana has high voter turnouts and often conducts extensive voter awareness campaigns under the SVEEP initiative.", link: "https://ceoharyana.gov.in/", isUT: false },
  { id: "HP", name: "Himachal Pradesh", seats: 4, fact: "Himachal Pradesh is home to Tashigang, one of the highest polling stations in the world at an altitude of over 15,256 feet.", link: "https://ceohimachal.nic.in/", isUT: false },
  { id: "JH", name: "Jharkhand", seats: 14, fact: "Elections in Jharkhand are often held in multiple phases to manage security effectively across its diverse terrain.", link: "https://ceo.jharkhand.gov.in/", isUT: false },
  { id: "KA", name: "Karnataka", seats: 28, fact: "Karnataka was one of the first states to extensively use IT solutions for voter registration and polling booth management.", link: "https://ceo.karnataka.gov.in/", isUT: false },
  { id: "KL", name: "Kerala", seats: 20, fact: "Kerala is known for its highly literate electorate and consistently records some of the highest voter turnouts in the country.", link: "http://www.ceo.kerala.gov.in/", isUT: false },
  { id: "MP", name: "Madhya Pradesh", seats: 29, fact: "Madhya Pradesh has pioneered several voter awareness campaigns under SVEEP.", link: "https://ceomadhyapradesh.nic.in/", isUT: false },
  { id: "MH", name: "Maharashtra", seats: 48, fact: "Maharashtra has the second-highest number of Lok Sabha constituencies and features one of the most vibrant urban voting bases.", link: "https://ceo.maharashtra.gov.in/", isUT: false },
  { id: "MN", name: "Manipur", seats: 2, fact: "Manipur elections often involve specialized security arrangements to ensure a peaceful voting process across its hills and valleys.", link: "https://ceomanipur.nic.in/", isUT: false },
  { id: "ML", name: "Meghalaya", seats: 2, fact: "Meghalaya conducts special voter enrollment drives targeting its youth population to ensure high participation.", link: "http://ceomeghalaya.nic.in/", isUT: false },
  { id: "MZ", name: "Mizoram", seats: 1, fact: "Mizoram is renowned for peaceful, orderly, and highly disciplined election campaigns, often coordinated with local community organizations.", link: "https://ceomizoram.nic.in/", isUT: false },
  { id: "NL", name: "Nagaland", seats: 1, fact: "The Election Commission makes special logistical arrangements to reach remote tribal villages in Nagaland.", link: "http://ceonagaland.nic.in/", isUT: false },
  { id: "OD", name: "Odisha", seats: 21, fact: "Odisha is famous for holding simultaneous assembly and Lok Sabha elections with massive logistical coordination.", link: "http://ceoorissa.nic.in/", isUT: false },
  { id: "PB", name: "Punjab", seats: 13, fact: "Punjab's elections are highly festive and vibrant, with extensive participation from its rural and agricultural communities.", link: "https://ceopunjab.gov.in/", isUT: false },
  { id: "RJ", name: "Rajasthan", seats: 25, fact: "Rajasthan spans vast desert areas, prompting the ECI to set up special polling booths for remote, nomadic populations.", link: "https://ceorajasthan.nic.in/", isUT: false },
  { id: "SK", name: "Sikkim", seats: 1, fact: "Sikkim has a unique assembly structure that includes a reserved seat for the monastic community (Sangha).", link: "http://ceosikkim.nic.in/", isUT: false },
  { id: "TN", name: "Tamil Nadu", seats: 39, fact: "Tamil Nadu has a long history of distinct regional politics and consistently high female voter participation.", link: "https://www.elections.tn.gov.in/", isUT: false },
  { id: "TS", name: "Telangana", seats: 17, fact: "Telangana heavily integrates technology in its electoral process, including extensive use of apps for election monitoring.", link: "https://ceotelangana.nic.in/", isUT: false },
  { id: "TR", name: "Tripura", seats: 2, fact: "Tripura frequently records the highest voter turnout percentages in the country, often crossing the 90% mark.", link: "http://ceotripura.nic.in/", isUT: false },
  { id: "UP", name: "Uttar Pradesh", seats: 80, fact: "UP sends the highest number of Members of Parliament (MPs) to the Lok Sabha, making it politically the most crucial state in India.", link: "https://ceouttarpradesh.nic.in/", isUT: false },
  { id: "UK", name: "Uttarakhand", seats: 5, fact: "Uttarakhand features complex Himalayan terrain, requiring polling parties to travel for days on foot to reach remote booths.", link: "http://ceo.uk.gov.in/", isUT: false },
  { id: "WB", name: "West Bengal", seats: 42, fact: "West Bengal is known for exceptionally high voter turnout rates, often exceeding 80% during major elections.", link: "http://ceowestbengal.nic.in/", isUT: false },
  // Union Territories
  { id: "AN", name: "Andaman and Nicobar Islands", seats: 1, fact: "Elections here involve transporting polling materials via boats and helicopters across the archipelago.", link: "https://ceoandaman.nic.in/", isUT: true },
  { id: "CH", name: "Chandigarh", seats: 1, fact: "Chandigarh boasts a highly urbanized electorate and consistently models efficient urban polling management.", link: "http://ceochandigarh.gov.in/", isUT: true },
  { id: "DN", name: "Dadra and Nagar Haveli and Daman and Diu", seats: 2, fact: "This newly merged UT conducts localized elections focusing heavily on its distinct cultural demographics.", link: "https://ceodaman.nic.in/", isUT: true },
  { id: "DL", name: "Delhi", seats: 7, fact: "Delhi elections are highly scrutinized and serve as a testing ground for innovative voter accessibility initiatives.", link: "https://ceodelhi.gov.in/", isUT: true },
  { id: "JK", name: "Jammu and Kashmir", seats: 5, fact: "Elections in J&K require massive security coordination and special provisions for migrant voters.", link: "http://ceojk.nic.in/", isUT: true },
  { id: "LA", name: "Ladakh", seats: 1, fact: "Ladakh holds the record for some of the highest and most remote polling stations, facing extreme weather conditions.", link: "https://ceoladakh.nic.in/", isUT: true },
  { id: "LD", name: "Lakshadweep", seats: 1, fact: "Lakshadweep is India's smallest Lok Sabha constituency by number of voters.", link: "https://ceolakshadweep.gov.in/", isUT: true },
  { id: "PY", name: "Puducherry", seats: 1, fact: "Puducherry features non-contiguous districts located in different states, making electoral logistics unique.", link: "https://ceopuducherry.py.gov.in/", isUT: true }
];

const stateSelector = document.getElementById('state-selector');
const stateDetails = document.getElementById('state-details');
const statePlaceholder = document.getElementById('state-placeholder');
const stateSeatsDisplay = document.getElementById('state-seats');
const stateFactDisplay = document.getElementById('state-fact');
const stateCeoLink = document.getElementById('state-ceo-link');

function initMapExplorer() {
  if (!stateSelector) return;
  
  // Populate dropdown
  stateElectionData.forEach(state => {
    const opt = document.createElement('option');
    opt.value = state.id;
    opt.textContent = state.name;
    stateSelector.appendChild(opt);
  });

  // Handle Selection
  stateSelector.addEventListener('change', (e) => {
    const selectedStateId = e.target.value;
    const data = stateElectionData.find(s => s.id === selectedStateId);
    
    if (data) {
      statePlaceholder.classList.add('hidden');
      stateDetails.classList.remove('hidden');
      
      // Update Google Map
      const mapIframe = document.getElementById('gmap-iframe');
      if (mapIframe) {
        mapIframe.src = `https://maps.google.com/maps?q=Election%20Commission%20of%20India,%20${encodeURIComponent(data.name)}&t=&z=6&ie=UTF8&iwloc=&output=embed`;
      }
      
      // Animate update
      stateDetails.style.opacity = '0';
      setTimeout(() => {
        stateSeatsDisplay.textContent = data.seats;
        stateFactDisplay.textContent = data.fact;
        stateCeoLink.href = data.link;
        stateDetails.style.opacity = '1';
        stateDetails.style.transition = 'opacity 0.3s ease-in-out';
      }, 50);
    }
  });
}

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
  initMapExplorer();
  initCountdownTimer();
  initStatesView();
  initLanguageSelector();
  initTranslatorTool();
});

// ==========================================
// TEXT TRANSLATOR TOOL LOGIC
// ==========================================

function initTranslatorTool() {
  const translateInput = document.getElementById('translate-input');
  const targetLangSelect = document.getElementById('translator-target-lang');
  const translateBtn = document.getElementById('translate-btn');
  const outputContainer = document.getElementById('translator-output-container');
  const outputText = document.getElementById('translate-output');

  if (!translateBtn) return;

  translateBtn.addEventListener('click', async () => {
    const text = translateInput.value.trim();
    const targetLang = targetLangSelect.value;

    if (!text) {
      alert("Please enter some text to translate.");
      return;
    }

    // Show loading state
    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    outputContainer.classList.remove('hidden');
    outputText.textContent = "Processing your request...";

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetLang })
      });

      const data = await response.json();
      
      if (data.translatedText) {
        outputText.textContent = data.translatedText;
      } else {
        outputText.textContent = "Sorry, translation failed. Please try again.";
      }
    } catch (error) {
      console.error("Translation error:", error);
      outputText.textContent = "Error connecting to the translation service.";
    } finally {
      translateBtn.disabled = false;
      translateBtn.textContent = "Translate ⚡";
    }
  });
}

// ==========================================
// CUSTOM LANGUAGE SELECTOR
// ==========================================

function initLanguageSelector() {
  const langSelect = document.getElementById('language-select');
  if (!langSelect) return;

  // Check if we have a saved language and set the dropdown
  const currentLang = document.cookie.split('; ').find(row => row.startsWith('googtrans='))?.split('=')[1];
  if (currentLang) {
    const langCode = currentLang.split('/').pop();
    langSelect.value = langCode;
  }

  langSelect.addEventListener('change', (e) => {
    const lang = e.target.value;
    
    if (lang === 'en') {
      // Clear cookie to restore English
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname}`;
    } else {
      // Set the Google Translate cookie (e.g., /en/hi)
      document.cookie = `googtrans=/en/${lang}; path=/`;
      document.cookie = `googtrans=/en/${lang}; path=/; domain=${window.location.hostname}`;
    }
    
    // Reload to apply changes site-wide
    window.location.reload();
  });
}

// ==========================================
// STATES & UTS VIEW LOGIC
// ==========================================

function initStatesView() {
  const statesGrid = document.getElementById('states-grid');
  const utsGrid = document.getElementById('uts-grid');
  const stateSearchInput = document.getElementById('state-search');
  if (!statesGrid || !utsGrid) return;

  function renderStates(filter = '') {
    statesGrid.innerHTML = '';
    utsGrid.innerHTML = '';
    
    const filteredData = stateElectionData.filter(s => 
      s.name.toLowerCase().includes(filter.toLowerCase())
    );

    filteredData.forEach(state => {
      const card = document.createElement('div');
      // No transparency: solid background
      card.className = 'date-card';
      card.style.background = 'rgba(15, 23, 42, 1)'; // Solid deep navy
      card.style.border = '1px solid rgba(255, 255, 255, 0.1)';
      card.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
      card.innerHTML = `
        <div class="date-year" style="font-size: 4rem; color: rgba(255,255,255,0.1);">${state.id}</div>
        <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem; color: var(--primary);">${state.name}</h4>
        <div style="font-size: 0.9rem; color: var(--text-main); margin-bottom: 1rem;">
          <strong>Legislature:</strong> ${state.seats > 10 ? 'Unicameral' : 'Bicameral'}
        </div>
        <div style="font-size: 1.5rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.25rem;">${state.seats}</div>
        <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Assembly Seats</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 1rem; line-height: 1.5;">${state.fact.substring(0, 80)}...</p>
      `;
      
      if (state.isUT) {
        utsGrid.appendChild(card);
      } else {
        statesGrid.appendChild(card);
      }
    });
  }

  stateSearchInput.addEventListener('input', (e) => {
    renderStates(e.target.value);
  });

  renderStates();
}

// GOOGLE TRANSLATE INIT - MOVED TO INDEX.HTML FOR BETTER TIMING
// ==========================================

// ==========================================
// DATES & DEADLINES LOGIC
// ==========================================

function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  
  if (!daysEl) return; // Ensure elements exist

  // Set target date (e.g., Estimated General Election 2029)
  // We'll set it to May 1, 2029 for demo purposes
  const targetDate = new Date('May 1, 2029 00:00:00').getTime();

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      daysEl.textContent = "000";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Format with leading zeros
    daysEl.textContent = String(days).padStart(3, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  // Update immediately and then every second
  updateTimer();
  setInterval(updateTimer, 1000);
}

// ==========================================
// EVM & VVPAT INTERACTION
// ==========================================

window.castVote = function(candidateName, index) {
  const lamps = document.querySelectorAll('.vote-lamp');
  const statusText = document.getElementById('evm-status-text');
  const slip = document.getElementById('vvpat-slip');
  const slipName = document.getElementById('slip-candidate-name');
  const slipNum = document.getElementById('slip-candidate-num');
  const slipTime = document.getElementById('vvpat-timestamp');
  const vvpatStatus = document.getElementById('vvpat-status');
  const evmDisplay = document.getElementById('evm-display');

  // Prevent multiple simultaneous votes
  if (statusText.textContent !== "READY TO VOTE") return;

  // 1. Visual Feedback on EVM
  lamps[index].classList.add('active');
  statusText.textContent = "VOTE RECORDED";
  statusText.style.color = "#ef4444";
  evmDisplay.style.borderColor = "#ef4444";
  
  // 2. Prepare VVPAT Slip
  slipName.textContent = candidateName;
  slipNum.textContent = index + 1;
  slipTime.textContent = new Date().toLocaleString();
  vvpatStatus.textContent = "VERIFYING VOTE...";
  vvpatStatus.style.color = "#f97316";
  
  // 3. Show Slip Animation (Drops into view)
  setTimeout(() => {
    slip.classList.add('show');
  }, 500);

  // 4. Simulate the 7-second verification period (ECI Standard)
  setTimeout(() => {
    // Slip drops into the secure box
    slip.classList.remove('show');
    slip.classList.add('drop');
    
    setTimeout(() => {
      // 1. Disable transition to snap back to top
      slip.classList.add('no-transition');
      slip.classList.remove('drop');
      
      // 2. Reset units for next voter
      lamps[index].classList.remove('active');
      statusText.textContent = "READY TO VOTE";
      statusText.style.color = "#22c55e";
      evmDisplay.style.borderColor = "#1e293b";
      vvpatStatus.textContent = "UNIT READY";
      vvpatStatus.style.color = "#22c55e";
      
      // 3. Re-enable transition for next vote after a small delay
      setTimeout(() => {
        slip.classList.remove('no-transition');
      }, 100);
    }, 1500);
  }, 7000);
};

// ==========================================
// DOCUMENT CHECKLIST LOGIC
// ==========================================

function initDocumentChecklist() {
  const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
  const statusMsg = document.getElementById('checklist-status-msg');
  if (!statusMsg) return;

  function updateStatus() {
    const ageChecked = Array.from(checkboxes).some(cb => cb.id.startsWith('doc-age') && cb.checked);
    const addChecked = Array.from(checkboxes).some(cb => cb.id.startsWith('doc-add') && cb.checked);
    const photoChecked = document.getElementById('doc-oth-1').checked;

    if (ageChecked && addChecked && photoChecked) {
      statusMsg.innerHTML = '🎉 <span style="color: #22c55e;">You have all the required documents!</span> You are ready to register.';
    } else {
      let missing = [];
      if (!ageChecked) missing.push("Age Proof");
      if (!addChecked) missing.push("Address Proof");
      if (!photoChecked) missing.push("Photograph");
      statusMsg.innerHTML = `Still need: <span style="color: var(--primary);">${missing.join(", ")}</span>`;
    }
  }

  checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      // Toggle parent class for styling
      cb.closest('.check-item').classList.toggle('checked', cb.checked);
      updateStatus();
    });
  });
}

// Call the checklist init
document.addEventListener('DOMContentLoaded', () => {
  initDocumentChecklist();
});
