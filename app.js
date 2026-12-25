// ====== ESTADO ======
let currentTheme = "fiesta";
let currentQuestionIndex = 0;
let QUESTIONS = THEMES[currentTheme].questions;

let turn = "A";
let pool = 0;
let steals = { A: 0, B: 0 };
let mode = "normal";
let stealTeam = null;
let questionActive = true;
const scores = { A: 0, B: 0 };

let listenTimer = null;
let listenTimeout = null;
const LISTEN_SECONDS = 5;

// ====== SONIDOS ======
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playTone(freq, duration, type = "sine", volume = 0.2) {
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.stop(ctx.currentTime + duration);
}
function soundReveal() {
  playTone(660, 0.12, "sine", 0.25);
  setTimeout(() => playTone(880, 0.18, "sine", 0.25), 110);
}
function soundStrike() {
  playTone(180, 0.35, "sawtooth", 0.3);
}
function soundSteal() {
  playTone(520, 0.1, "square", 0.2);
  setTimeout(() => playTone(520, 0.1, "square", 0.2), 120);
  setTimeout(() => playTone(520, 0.1, "square", 0.2), 240);
}
function soundWin() {
  playTone(523, 0.15, "sine", 0.25);
  setTimeout(() => playTone(659, 0.15, "sine", 0.25), 150);
  setTimeout(() => playTone(784, 0.25, "sine", 0.25), 300);
}

// ====== TTS ======
function speakQuestion(onDone) {
  if (!("speechSynthesis" in window)) {
    document.getElementById("voiceStatus").textContent =
      "Este navegador no soporta lectura en voz alta.";
    if (onDone) onDone();
    return;
  }
  const q = QUESTIONS[currentQuestionIndex];
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(q.question);
  utter.lang = "es-MX";
  utter.rate = 1.0;
  utter.pitch = 1.0;
  utter.onstart = () => {
    document.getElementById("voiceStatus").textContent = "Leyendo pregunta...";
  };
  utter.onend = () => {
    document.getElementById("voiceStatus").textContent = "";
    if (onDone) onDone();
  };
  window.speechSynthesis.speak(utter);
}

// ====== TEMAS ======
function fillThemeSelect() {
  const select = document.getElementById("themeSelect");
  select.innerHTML = "";
  Object.keys(THEMES).forEach((key) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = THEMES[key].name;
    select.appendChild(opt);
  });
  select.value = currentTheme;
}

function changeTheme() {
  const select = document.getElementById("themeSelect");
  currentTheme = select.value;
  QUESTIONS = THEMES[currentTheme].questions;
  currentQuestionIndex = 0;
  renderQuestion(true);
}

// ====== RENDER ======
function renderQuestion(autoFlow = true) {
  const q = QUESTIONS[currentQuestionIndex];
  document.getElementById("question").textContent = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach((ans, i) => {
    const div = document.createElement("div");
    div.className = "answer";
    div.id = `answer-${i}`;
    div.textContent = `${i + 1}`;
    div.onclick = () => revealAnswer(i);
    answersDiv.appendChild(div);
  });

  turn = "A";
  pool = 0;
  steals = { A: 0, B: 0 };
  mode = "normal";
  stealTeam = null;
  questionActive = true;
  clearListenTimers();
  updateUI();

  if (autoFlow) {
    speakQuestion(() => {
      if (questionActive) startListening();
    });
  }
}

function updateUI() {
  document.getElementById("scoreA").textContent = scores.A;
  document.getElementById("scoreB").textContent = scores.B;

  document.getElementById("turnLabel").textContent =
    mode === "steal"
      ? `Robo: Equipo ${stealTeam}`
      : `Turno: Equipo ${turn}`;

  document.getElementById("poolLabel").textContent =
    `Puntos en juego: ${pool}`;

  document.getElementById("modeLabel").textContent =
    mode === "steal" ? "MODO ROBO - 1 respuesta para ganar" : "";

  document.getElementById("strikesA").textContent =
    "X ".repeat(steals.A).trim() || "-";
  document.getElementById("strikesB").textContent =
    "X ".repeat(steals.B).trim() || "-";
}

// ====== REVELAR ======
function revealAnswer(index) {
  if (!questionActive) return;

  const q = QUESTIONS[currentQuestionIndex];
  const el = document.getElementById(`answer-${index}`);
  if (el.classList.contains("revealed")) return;

  el.classList.add("revealed");
  el.textContent = `${q.answers[index].text} - ${q.answers[index].points}`;

  pool += q.answers[index].points;
  soundReveal();

  if (mode === "steal") {
    scores[stealTeam] += pool;
    pool = 0;
    questionActive = false;
    clearListenTimers();
    soundWin();
    updateUI();
    return;
  }

  const totalRevealed = q.answers.filter((_, i) =>
    document.getElementById(`answer-${i}`).classList.contains("revealed")
  ).length;

  if (totalRevealed === q.answers.length) {
    scores[turn] += pool;
    pool = 0;
    questionActive = false;
    clearListenTimers();
    soundWin();
  }

  updateUI();
}

// ====== STRIKE ======
function addStrike(team) {
  if (!questionActive) return;
  if (mode === "steal" && team === stealTeam) return;

  steals[team]++;
  soundStrike();

  if (mode === "normal" && steals[team] >= 3) {
    mode = "steal";
    stealTeam = team === "A" ? "B" : "A";
    steals[stealTeam] = 0;
    soundSteal();
  } else if (mode === "steal" && steals[stealTeam] >= 1) {
    const other = stealTeam === "A" ? "B" : "A";
    scores[other] += pool;
    pool = 0;
    questionActive = false;
    clearListenTimers();
    soundWin();
  }

  updateUI();
}

// ====== SIGUIENTE / REINICIAR ======
function nextQuestion() {
  currentQuestionIndex = (currentQuestionIndex + 1) % QUESTIONS.length;
  renderQuestion(true);
}
function resetGame() {
  scores.A = 0;
  scores.B = 0;
  currentQuestionIndex = 0;
  renderQuestion(true);
}

// ====== VOZ: RECONOCIMIENTO ======
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let listening = false;
let heardSomething = false;

function initRecognition() {
  if (!SpeechRecognition) {
    document.getElementById("voiceStatus").textContent =
      "Este navegador no soporta reconocimiento de voz. Usa Chrome o Edge.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "es-MX";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 4;

  recognition.onstart = () => {
    listening = true;
    heardSomething = false;
    document.getElementById("micBtn").classList.add("listening");
    document.getElementById("voiceStatus").textContent = "Escuchando...";
    startListenTimer();
  };

  recognition.onend = () => {
    listening = false;
    document.getElementById("micBtn").classList.remove("listening");
    clearListenTimers();
    if (!heardSomething && questionActive) {
      document.getElementById("voiceStatus").textContent =
        "Sin respuesta - X automatico";
      addStrike(turn);
    } else {
      document.getElementById("voiceStatus").textContent = "";
    }
  };

  recognition.onerror = (event) => {
    listening = false;
    document.getElementById("micBtn").classList.remove("listening");
    clearListenTimers();
    document.getElementById("voiceStatus").textContent =
      "Error de voz: " + event.error;
  };

  recognition.onresult = (event) => {
    heardSomething = true;
    clearListenTimers();
    const alternatives = [];
    for (let i = 0; i < event.results[0].length; i++) {
      alternatives.push(event.results[0][i].transcript.toLowerCase().trim());
    }
    document.getElementById("voiceStatus").textContent =
      "Escuche: " + alternatives[0];
    checkAnswer(alternatives);
  };
}

// ====== TEMPORIZADOR ======
function startListenTimer() {
  clearListenTimers();
  let remaining = LISTEN_SECONDS;
  document.getElementById("voiceStatus").textContent =
    `Escuchando... ${remaining}s`;

  listenTimer = setInterval(() => {
    remaining--;
    if (remaining > 0) {
      document.getElementById("voiceStatus").textContent =
        `Escuchando... ${remaining}s`;
    }
  }, 1000);

  listenTimeout = setTimeout(() => {
    clearListenTimers();
    if (listening) {
      recognition.stop();
    }
  }, LISTEN_SECONDS * 1000);
}

function clearListenTimers() {
  if (listenTimer) {
    clearInterval(listenTimer);
    listenTimer = null;
  }
  if (listenTimeout) {
    clearTimeout(listenTimeout);
    listenTimeout = null;
  }
}

function startListening() {
  if (!recognition) initRecognition();
  if (!recognition) return;
  if (listening) {
    recognition.stop();
    return;
  }
  if (!questionActive) {
    document.getElementById("voiceStatus").textContent =
      "La pregunta ya termino. Pasa a la siguiente.";
    return;
  }
  heardSomething = false;
  recognition.start();
}

// ====== COINCIDENCIA DIFUSA ======
function levenshtein(a, b) {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1] === a[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function similarity(a, b) {
  const longer = a.length > b.length ? a : b;
  const shorter = a.length > b.length ? b : a;
  if (longer.length === 0) return 1.0;
  const dist = levenshtein(longer, shorter);
  return (longer.length - dist) / longer.length;
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function checkAnswer(alternatives) {
  if (!questionActive) return;
  const q = QUESTIONS[currentQuestionIndex];

  let bestMatch = null;
  let bestScore = 0;
  let bestIndex = -1;

  for (let i = 0; i < q.answers.length; i++) {
    const el = document.getElementById(`answer-${i}`);
    if (el.classList.contains("revealed")) continue;

    const correct = normalize(q.answers[i].text);
    const correctWords = correct.split(" ");
    const candidates = [correct, ...(q.answers[i].aliases || []).map(normalize)];

    for (const spokenRaw of alternatives) {
      const spoken = normalize(spokenRaw);
      const spokenWords = spoken.split(" ");

      for (const cand of candidates) {
        const fullScore = similarity(spoken, cand);

        const candWords = cand.split(" ");
        let wordHits = 0;
        for (const cw of candWords) {
          if (spokenWords.some(sw => similarity(sw, cw) >= 0.7)) {
            wordHits++;
          }
        }
        const wordScore = candWords.length > 0 ? wordHits / candWords.length : 0;

        const score = Math.max(fullScore, wordScore);

        if (score > bestScore) {
          bestScore = score;
          bestMatch = spoken;
          bestIndex = i;
        }
      }
    }
  }

  const THRESHOLD = 0.55;

  if (bestIndex >= 0 && bestScore >= THRESHOLD) {
    document.getElementById("voiceStatus").textContent =
      `Coincidencia: "${bestMatch}" -> ${QUESTIONS[currentQuestionIndex].answers[bestIndex].text}`;
    revealAnswer(bestIndex);
  } else {
    document.getElementById("voiceStatus").textContent =
      `No coincidio: "${alternatives[0]}" - X automatico`;
    addStrike(turn);
  }
}
// ====== INICIO ======
fillThemeSelect();
initRecognition();
renderQuestion(true);