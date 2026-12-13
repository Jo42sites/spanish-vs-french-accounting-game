/* ==========================================================================
   Ledger Duel — game engine
   ========================================================================== */

(() => {
  "use strict";

  const { CATS, I18N, QUESTIONS, CODEX } = window.LEDGER_DATA;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const LOCALES = { en: "en-GB", es: "es-ES", fr: "fr-FR" };
  const CAT_LIST = ["charts", "statements", "rules", "tax", "vocab", "traps"];
  const STORAGE_KEY = "ledgerDuel.v1";
  const TIME_LIMIT = 20;
  const MAX_LIVES = 3;
  const RING_CIRC = 2 * Math.PI * 27;

  const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ------------------------------------------------------------------------
     Persistence
     ------------------------------------------------------------------------ */

  function loadSaved() {
    const fallback = { best: 0, runs: 0, bestAccuracy: 0, lang: null, sound: true };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        best: Number.isFinite(parsed.best) ? parsed.best : 0,
        runs: Number.isFinite(parsed.runs) ? parsed.runs : 0,
        bestAccuracy: Number.isFinite(parsed.bestAccuracy) ? parsed.bestAccuracy : 0,
        lang: ["es", "fr", "en"].includes(parsed.lang) ? parsed.lang : null,
        sound: parsed.sound !== false
      };
    } catch {
      return fallback;
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        best: saved.best,
        runs: saved.runs,
        bestAccuracy: saved.bestAccuracy,
        lang: state.lang,
        sound: state.sound
      }));
    } catch {
      /* localStorage can be unavailable in private mode; the game still works. */
    }
  }

  function detectLang() {
    const lang = (navigator.language || "en").slice(0, 2).toLowerCase();
    return lang === "es" || lang === "fr" ? lang : "en";
  }

  let saved = loadSaved();

  const state = {
    lang: saved.lang || detectLang(),
    sound: saved.sound,
    screen: "home",
    mode: "challenge",
    questions: [],
    index: 0,
    score: 0,
    lives: MAX_LIVES,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    answers: [],
    answered: false,
    selected: null,
    wasCorrect: false,
    wasTimeout: false,
    isNewBest: false,
    timeLimit: TIME_LIMIT,
    remaining: TIME_LIMIT * 1000,
    deadline: 0,
    timerId: null,
    lastTick: null,
    paused: false,
    pausedByModal: false,
    fiftyUsed: false,
    hintUsed: false,
    freezeUsed: false,
    eliminated: [],
    optionOrder: [],
    powerups: { fifty: 1, hint: 1, freeze: 1 },
    codexFilter: "all",
    codexQuery: "",
    codexSelected: (CODEX[0] && CODEX[0].id) || null
  };

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.en;
    let value = dict[key];
    if (value == null) value = I18N.en[key];
    if (value == null) value = key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        value = value.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return value;
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(LOCALES[state.lang] || "en-GB", {
      maximumFractionDigits: 0
    }).format(value || 0);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function splitSentences(text) {
    return String(text)
      .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý“"(])/u)
      .map((part) => part.trim())
      .filter(Boolean);
  }

  function countriesIn(text) {
    const lower = String(text).toLowerCase();
    return {
      es: lower.includes("spain") || lower.includes("españa") || lower.includes("spanish") ||
        lower.includes("espagne") || lower.includes("espagnol"),
      fr: lower.includes("france") || lower.includes("francia") || lower.includes("french") ||
        lower.includes("français") || lower.includes("francais")
    };
  }

  function stripCountryLead(text) {
    let out = String(text)
      .replace(/^in\s+(mainland\s+)?(spain|españa)\s*,\s*/i, "")
      .replace(/^in\s+(france|francia)\s*,\s*/i, "")
      .replace(/^en\s+(espagne|france|españa|francia)\s*,\s*/i, "")
      .replace(/^(mainland\s+)?(spain|españa|espagne)(?:'s|’s)?\s*[:,]?\s*/i, "")
      .replace(/^(france|francia)(?:'s|’s)?\s*[:,]?\s*/i, "")
      .trim();
    if (!out) return String(text);
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  function highlightCountries(text) {
    return escapeHtml(text)
      .replace(/\b(Spain|España)\b/gi, '<strong class="word-es">$1</strong>')
      .replace(/\b(France|Francia)\b/gi, '<strong class="word-fr">$1</strong>');
  }

  function formatAnswerText(text) {
    return escapeHtml(text)
      .replace(/\b(Spain|España)\s*:/gi, '<span class="ans-country ans-es">$1:</span>')
      .replace(/\b(France|Francia)\s*:/gi, '<span class="ans-country ans-fr">$1:</span>')
      .replace(/\bES\b/g, '<span class="ans-country ans-es">ES</span>')
      .replace(/\bFR\b/g, '<span class="ans-country ans-fr">FR</span>');
  }

  function rationaleCard(kind, label, sentences) {
    const text = escapeHtml(sentences.map(stripCountryLead).join(" "));
    return '<div class="rationale-card rationale-' + kind + '">' +
      '<span class="rationale-country"><span class="mini-flag ' + kind + '"></span>' +
      escapeHtml(label) + "</span>" +
      '<p class="rationale-text">' + text + "</p>" +
      "</div>";
  }

  function rationaleMarkup(text) {
    const sentences = splitSentences(text);
    if (!sentences.length) return "";

    const es = [];
    const fr = [];
    const other = [];

    sentences.forEach((sentence) => {
      const found = countriesIn(sentence);
      if (found.es && !found.fr) es.push(sentence);
      else if (found.fr && !found.es) fr.push(sentence);
      else other.push(sentence);
    });

    if (es.length && fr.length) {
      const note = other.length
        ? '<div class="rationale-note">' + other.map(highlightCountries).join(" ") + "</div>"
        : "";
      return '<div class="feedback-rationale has-two">' +
        rationaleCard("es", t("codex_spain"), es) +
        rationaleCard("fr", t("codex_france"), fr) +
        note +
        "</div>";
    }

    return '<div class="feedback-text">' + sentences.map((sentence) =>
      '<span class="fa-line">' + highlightCountries(sentence) + "</span>"
    ).join("") + "</div>";
  }

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function multiplier(streak) {
    if (streak >= 8) return 2.5;
    if (streak >= 5) return 2;
    if (streak >= 3) return 1.5;
    return 1;
  }

  function currentQuestion() {
    return state.questions[state.index] || null;
  }

  function getRankIndex(correct, total) {
    const pct = total > 0 ? correct / total : 0;
    if (pct >= 1) return 4;
    if (pct >= 0.75) return 3;
    if (pct >= 0.5) return 2;
    if (pct >= 0.25) return 1;
    return 0;
  }

  /* ------------------------------------------------------------------------
     Language and static UI
     ------------------------------------------------------------------------ */

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dataset.lang = state.lang;
    document.title = t("page_title");

    $$("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    $$("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    $$("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    $$("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    $$("[data-i18n-title]").forEach((element) => {
      element.setAttribute("title", t(element.dataset.i18nTitle));
    });
    $$("[data-lang-btn]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.langBtn === state.lang));
    });

    updateSoundButton();
  }

  function updateSoundButton() {
    const button = $("#soundBtn");
    if (!button) return;
    const label = t(state.sound ? "sound_on" : "sound_off");
    button.setAttribute("aria-pressed", String(state.sound));
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function setLang(lang) {
    if (!I18N[lang] || lang === state.lang) return;
    state.lang = lang;
    savePrefs();
    applyI18n();
    renderHomeStats();

    if (state.screen === "play" && state.questions.length) {
      renderModeUI();
      renderPlay();
    } else if (state.screen === "result") {
      renderResult();
    } else if (state.screen === "codex") {
      renderCodex();
    }

    showToast(t("toast_language"));
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */

  let toastTimer = null;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Screens and home stats
     ------------------------------------------------------------------------ */

  function showScreen(name) {
    state.screen = name;
    $$(".screen").forEach((screen) => {
      screen.classList.toggle("is-active", screen.dataset.screen === name);
    });
    $$(".nav-btn").forEach((button) => {
      const isHome = button.dataset.action === "home";
      const isCodex = button.dataset.action === "codex";
      const active = ((name === "home" || name === "play") && isHome) || (name === "codex" && isCodex);
      button.classList.toggle("is-current", active);
    });

    if (name === "home") renderHomeStats();
    if (name === "codex") renderCodex();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHomeStats() {
    const best = $("#statBest");
    const runs = $("#statRuns");
    const accuracy = $("#statAccuracy");
    if (!best || !runs || !accuracy) return;

    best.textContent = saved.runs ? formatNumber(saved.best) : "—";
    runs.textContent = formatNumber(saved.runs || 0);
    accuracy.textContent = saved.runs
      ? Math.round((saved.bestAccuracy || 0) * 100) + "%"
      : "—";
  }

  /* ------------------------------------------------------------------------
     Run setup
     ------------------------------------------------------------------------ */

  function pickChallenge() {
    const picked = [];
    CAT_LIST.forEach((cat) => {
      const list = QUESTIONS.filter((question) => question.cat === cat);
      shuffle(list);
      picked.push(...list.slice(0, 2));
    });
    return shuffle(picked);
  }

  function pickPractice() {
    return CAT_LIST.flatMap((cat) => {
      const list = QUESTIONS.filter((question) => question.cat === cat);
      return shuffle(list);
    });
  }

  function startRun(mode) {
    closeAllModals();
    stopTimer();

    state.mode = mode;
    state.questions = mode === "challenge" ? pickChallenge() : pickPractice();
    state.index = 0;
    state.score = 0;
    state.lives = MAX_LIVES;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.answers = [];
    state.answered = false;
    state.selected = null;
    state.wasCorrect = false;
    state.wasTimeout = false;
    state.isNewBest = false;
    state.remaining = TIME_LIMIT * 1000;
    state.deadline = 0;
    state.paused = false;
    state.powerups = { fifty: 1, hint: 1, freeze: 1 };

    showScreen("play");
    renderModeUI();

    if (!state.questions.length) return;
    startQuestion();
  }

  function renderModeUI() {
    const practice = state.mode === "practice";
    const modeChip = $("#modeChip");
    const hud = $("#hud");
    const powerbar = $("#powerbar");
    const livesHud = $("#livesHud");
    const timerHud = $("#timerHud");

    if (modeChip) modeChip.textContent = t(practice ? "mode_practice" : "mode_challenge");
    if (hud) hud.classList.toggle("is-practice", practice);
    if (powerbar) powerbar.classList.toggle("is-practice", practice);
    if (livesHud) livesHud.hidden = practice;
    if (timerHud) timerHud.hidden = practice;

    renderPowerups();
  }

  function startQuestion() {
    const question = currentQuestion();
    if (!question) return;

    state.answered = false;
    state.selected = null;
    state.wasCorrect = false;
    state.wasTimeout = false;
    state.fiftyUsed = false;
    state.hintUsed = false;
    state.freezeUsed = false;
    state.eliminated = [];
    state.optionOrder = shuffle(question.opts[state.lang].map((_, index) => index));
    state.remaining = TIME_LIMIT * 1000;
    state.lastTick = null;
    state.paused = false;
    stopTimer();

    renderPlay();

    if (state.mode === "challenge") {
      state.deadline = performance.now() + state.remaining;
      startTimer();
    }

    const card = $("#questionCard");
    if (card) card.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Rendering the play screen
     ------------------------------------------------------------------------ */

  function renderPlay() {
    const question = currentQuestion();
    if (!question) return;

    const isBoss = state.mode === "challenge" && state.index === state.questions.length - 1;
    const roundChip = $("#roundChip");
    const bossChip = $("#bossChip");
    const catChip = $("#catChip");
    const focusChip = $("#focusChip");
    const questionCard = $("#questionCard");
    const questionText = $("#questionText");

    if (roundChip) {
      roundChip.textContent = t("file_of", {
        n: state.index + 1,
        total: state.questions.length
      });
    }
    if (bossChip) bossChip.hidden = !isBoss;
    if (catChip) catChip.textContent = t("cat_" + question.cat);
    if (questionCard) questionCard.style.setProperty("--cat-color", CATS[question.cat].color);
    if (focusChip) focusChip.textContent = question.focus;
    if (questionText) questionText.textContent = question.q[state.lang];
    if (questionCard) questionCard.classList.toggle("is-answered", state.answered);

    const opts = question.opts[state.lang];
    if (!state.optionOrder || state.optionOrder.length !== opts.length) {
      state.optionOrder = shuffle(opts.map((_, index) => index));
    }

    const answers = $("#answers");
    if (answers) {
      answers.innerHTML = "";
      state.optionOrder.forEach((realIndex, position) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer";
        button.dataset.real = String(realIndex);
        button.innerHTML =
          '<span class="answer-letter">' + String.fromCharCode(65 + position) + "</span>" +
          '<span class="answer-text"></span>' +
          '<span class="answer-mark">' + icon("i-check") + "</span>";
        button.querySelector(".answer-text").textContent = opts[realIndex];

        if (state.eliminated.includes(realIndex)) {
          button.classList.add("is-eliminated");
          button.disabled = true;
        }
        if (!state.answered) {
          button.addEventListener("click", () => chooseAnswer(realIndex));
        }
        answers.appendChild(button);
      });
    }

    const hintBox = $("#hintBox");
    if (hintBox) {
      if (state.hintUsed) {
        hintBox.hidden = false;
        hintBox.textContent = t("hint_prefix") + question.hint[state.lang];
      } else {
        hintBox.hidden = true;
        hintBox.textContent = "";
      }
    }

    if (state.answered) {
      applyAnswerState();
      renderFeedback();
    } else {
      const feedback = $("#feedback");
      if (feedback) {
        feedback.hidden = true;
        feedback.className = "feedback";
      }
      const pointsPop = $("#pointsPop");
      if (pointsPop) pointsPop.textContent = "";
    }

    renderHUD();
    renderProgress();
    renderPowerups();

    if (state.mode === "practice") {
      const timerText = $("#timerText");
      if (timerText) timerText.textContent = "∞";
    } else {
      updateTimerUI(state.remaining);
    }
  }

  function applyAnswerState() {
    const question = currentQuestion();
    if (!question) return;

    $$("#answers .answer").forEach((button) => {
      button.disabled = true;
      const realIndex = Number(button.dataset.real);
      const isCorrect = realIndex === question.correct;
      const isSelected = realIndex === state.selected;
      const mark = button.querySelector(".answer-mark");

      if (isCorrect) {
        button.classList.add("is-correct");
        if (mark) mark.innerHTML = icon("i-check");
      } else if (isSelected) {
        button.classList.add("is-wrong");
        if (mark) mark.innerHTML = icon("i-x");
      } else {
        button.classList.add("is-dim");
      }

      if (state.eliminated.includes(realIndex)) {
        button.classList.add("is-eliminated");
      }
    });
  }

  function renderHUD() {
    const scoreValue = $("#scoreValue");
    const streakValue = $("#streakValue");
    const multiplierValue = $("#multiplierValue");
    const streakHud = $("#streakHud");
    const livesValue = $("#livesValue");

    if (scoreValue) scoreValue.textContent = formatNumber(state.score);
    if (streakValue) streakValue.textContent = String(state.streak);
    if (multiplierValue) multiplierValue.textContent = "x" + String(multiplier(state.streak));
    if (streakHud) streakHud.classList.toggle("is-hot", state.streak >= 3);

    if (livesValue) {
      livesValue.innerHTML = Array.from({ length: MAX_LIVES }, (_, index) =>
        `<svg class="icon heart${index < state.lives ? "" : " lost"}" aria-hidden="true"><use href="#i-heart"/></svg>`
      ).join("");
      livesValue.setAttribute("aria-label", t("lives_aria", { n: state.lives }));
    }
  }

  function renderProgress() {
    const track = $("#progressTrack");
    if (!track) return;
    track.innerHTML = state.questions.map((_, index) => {
      const log = state.answers.find((answer) => answer.index === index);
      let className = "progress-seg";
      if (log) className += log.correct ? " is-correct" : " is-wrong";
      else if (index === state.index) className += " is-current";
      return '<span class="' + className + '"></span>';
    }).join("");
  }

  function renderPowerups() {
    const counts = {
      fifty: $("#countFifty"),
      hint: $("#countHint"),
      freeze: $("#countFreeze")
    };
    Object.keys(counts).forEach((key) => {
      if (counts[key]) counts[key].textContent = String(state.powerups[key]);
    });

    $$(".power-btn").forEach((button) => {
      const kind = button.dataset.power;
      const used = kind === "fifty"
        ? state.fiftyUsed
        : kind === "hint"
          ? state.hintUsed
          : state.freezeUsed;
      const unavailable =
        state.answered ||
        state.powerups[kind] <= 0 ||
        used ||
        (kind === "freeze" && state.mode === "practice");
      button.disabled = unavailable;
    });
  }

  function renderFeedback() {
    const question = currentQuestion();
    if (!question) return;

    const feedback = $("#feedback");
    const feedbackVerdict = $("#feedbackVerdict");
    const feedbackText = $("#feedbackText");
    const feedbackAnswer = $("#feedbackAnswer");
    const nextSpan = $("#nextBtn span");

    if (feedback) {
      feedback.hidden = false;
      feedback.className = "feedback " + (state.wasCorrect ? "is-correct" : "is-wrong");
    }
    if (feedbackVerdict) {
      const key = state.wasTimeout
        ? "feedback_timeout"
        : state.wasCorrect
          ? "feedback_correct"
          : "feedback_wrong";
      const last = state.answers[state.answers.length - 1] || {};
      const points = Number(last.points) || 0;
      feedbackVerdict.className = "feedback-verdict " + (state.wasCorrect ? "is-correct" : "is-wrong");
      feedbackVerdict.innerHTML =
        '<span class="verdict-icon">' + icon(state.wasCorrect ? "i-check" : "i-x") + "</span>" +
        '<span class="verdict-text">' + escapeHtml(t(key)) + "</span>" +
        (points > 0 ? '<span class="verdict-points">+' + formatNumber(points) + " pts</span>" : "");
    }
    if (feedbackAnswer) {
      const correctAnswer = question.opts[state.lang][question.correct];
      const correctPosition = Math.max(0, state.optionOrder.indexOf(question.correct));
      const correctLetter = String.fromCharCode(65 + correctPosition);
      feedbackAnswer.innerHTML =
        '<div class="fa-answer"><span class="fa-letter">' + correctLetter + '.</span>' +
        '<span class="fa-text">' + formatAnswerText(correctAnswer) + "</span></div>";
    }
    if (feedbackText) {
      feedbackText.innerHTML = rationaleMarkup(question.exp[state.lang]);
    }

    if (nextSpan) {
      const isLast = state.index >= state.questions.length - 1;
      const noLives = state.mode === "challenge" && state.lives <= 0;
      nextSpan.textContent = (isLast || noLives) ? t("feedback_see_results") : t("feedback_next");
    }
  }

  /* ------------------------------------------------------------------------
     Timer
     ------------------------------------------------------------------------ */

  function startTimer() {
    stopTimer();
    state.timerId = window.setInterval(tickTimer, 100);
    tickTimer();
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function tickTimer() {
    if (state.answered || state.paused || state.screen !== "play") return;
    const remaining = Math.max(0, state.deadline - performance.now());
    state.remaining = remaining;
    updateTimerUI(remaining);

    if (remaining <= 0) {
      chooseAnswer(null, true);
      return;
    }

    const seconds = Math.ceil(remaining / 1000);
    if (seconds <= 5 && seconds !== state.lastTick) {
      state.lastTick = seconds;
      playTick();
    }
  }

  function updateTimerUI(remaining) {
    const ring = $("#ringFg");
    const timerRing = $(".timer-ring");
    const timerText = $("#timerText");

    if (ring) {
      const ratio = Math.max(0, Math.min(1, remaining / (TIME_LIMIT * 1000)));
      ring.style.strokeDashoffset = String(RING_CIRC * (1 - ratio));
    }
    if (timerRing) {
      timerRing.classList.toggle("is-low", !state.answered && remaining <= 5000 && remaining > 0);
    }
    if (timerText) {
      timerText.textContent = String(Math.max(0, Math.ceil(remaining / 1000)));
    }
  }

  /* ------------------------------------------------------------------------
     Answering
     ------------------------------------------------------------------------ */

  function chooseAnswer(realIndex, timedOut = false) {
    if (state.answered || state.screen !== "play") return;
    const question = currentQuestion();
    if (!question) return;
    if (!timedOut && state.eliminated.includes(realIndex)) return;

    const correct = !timedOut && realIndex === question.correct;
    state.answered = true;
    state.selected = timedOut ? null : realIndex;
    state.wasCorrect = correct;
    state.wasTimeout = timedOut;
    stopTimer();

    let points = 0;

    if (correct) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);

      const timeBonus = state.mode === "challenge"
        ? Math.round((Math.max(0, state.remaining) / (TIME_LIMIT * 1000)) * 100)
        : 0;
      const bossMultiplier = state.mode === "challenge" && state.index === state.questions.length - 1 ? 2 : 1;

      points = Math.round((100 + timeBonus) * multiplier(state.streak) * bossMultiplier);
      state.score += points;

      if (state.mode === "challenge" && state.correctCount % 6 === 0 && state.lives < MAX_LIVES) {
        state.lives += 1;
        showToast(t("toast_life"));
      }
      if (state.mode === "challenge" && state.correctCount % 4 === 0) {
        grantPowerup();
      }

      playCorrect();
      if (bossMultiplier === 2) launchConfetti(36);
    } else {
      state.streak = 0;
      if (state.mode === "challenge") {
        state.lives = Math.max(0, state.lives - 1);
      }
      playWrong();
    }

    state.answers.push({
      index: state.index,
      qid: question.id,
      selected: timedOut ? null : realIndex,
      optionOrder: state.optionOrder.slice(),
      correct,
      timeout: timedOut,
      points
    });

    renderPlay();

    const scoreValue = $("#scoreValue");
    if (scoreValue) {
      scoreValue.classList.remove("is-bumped");
      void scoreValue.offsetWidth;
      scoreValue.classList.add("is-bumped");
    }
  }

  function grantPowerup() {
    const keys = ["fifty", "hint", "freeze"].filter((key) => state.powerups[key] < 3);
    if (!keys.length) {
      state.score += 50;
      showToast(t("toast_powerup_full"));
      return;
    }
    const key = keys[Math.floor(Math.random() * keys.length)];
    state.powerups[key] += 1;
    showToast(t("toast_powerup", { name: t("power_" + key) }));
  }

  function usePower(kind) {
    if (state.screen !== "play" || state.answered) return;
    if (!state.powerups[kind]) {
      showToast(t("toast_no_power"));
      return;
    }

    if (kind === "fifty") {
      if (state.fiftyUsed) return;
      const question = currentQuestion();
      if (!question) return;
      const wrong = question.opts[state.lang]
        .map((_, index) => index)
        .filter((index) => index !== question.correct && !state.eliminated.includes(index));
      shuffle(wrong);
      const remove = wrong.slice(0, 2);
      if (!remove.length) return;

      state.eliminated.push(...remove);
      state.fiftyUsed = true;
      state.powerups.fifty -= 1;
      playClick();
      renderPlay();
      showToast(t("toast_fifty"));
      return;
    }

    if (kind === "hint") {
      if (state.hintUsed) return;
      state.hintUsed = true;
      state.powerups.hint -= 1;
      playClick();
      renderPlay();
      showToast(t("toast_hint"));
      return;
    }

    if (kind === "freeze") {
      if (state.freezeUsed || state.mode !== "challenge") return;
      state.freezeUsed = true;
      state.powerups.freeze -= 1;
      state.deadline += 8000;
      state.remaining = Math.max(0, state.deadline - performance.now());
      updateTimerUI(state.remaining);
      playClick();
      renderPowerups();
      showToast(t("toast_frozen"));
    }
  }

  function nextQuestion() {
    if (!state.answered) return;
    const isLast = state.index >= state.questions.length - 1;
    const noLives = state.mode === "challenge" && state.lives <= 0;
    if (isLast || noLives) {
      endRun();
      return;
    }
    state.index += 1;
    startQuestion();
  }

  /* ------------------------------------------------------------------------
     Results
     ------------------------------------------------------------------------ */

  function endRun() {
    stopTimer();

    const total = state.questions.length;
    const answered = state.answers.length;
    const accuracy = answered ? state.correctCount / answered : 0;
    const previousBest = saved.best || 0;

    state.isNewBest = state.score > previousBest && answered > 0;
    saved.best = Math.max(previousBest, state.score);
    saved.runs = (saved.runs || 0) + 1;
    saved.bestAccuracy = Math.max(saved.bestAccuracy || 0, accuracy);
    savePrefs();

    renderResult();
    showScreen("result");

    if (state.isNewBest) showToast(t("toast_new_best"));
    playFinish(accuracy >= 0.6);
    launchConfetti(accuracy >= 0.6 ? 90 : 24);
  }

  function renderResult() {
    const total = state.questions.length;
    const answered = state.answers.length;
    const accuracy = answered ? Math.round((state.correctCount / answered) * 100) : 0;
    const rankIndex = getRankIndex(state.correctCount, total);

    const resultRank = $("#resultRank");
    const resultSub = $("#resultSub");
    const resultScore = $("#resultScore");
    const resultAccuracy = $("#resultAccuracy");
    const resultCorrect = $("#resultCorrect");
    const resultStreak = $("#resultStreak");
    const rankNumber = $("#rankNumber");
    const newBest = $("#newBest");

    if (resultRank) resultRank.textContent = t("rank_" + rankIndex);
    if (resultSub) resultSub.textContent = t("rank_desc_" + rankIndex);
    if (resultScore) resultScore.textContent = formatNumber(state.score);
    if (resultAccuracy) resultAccuracy.textContent = accuracy + "%";
    if (resultCorrect) resultCorrect.textContent = state.correctCount + "/" + total;
    if (resultStreak) resultStreak.textContent = String(state.bestStreak);
    if (rankNumber) rankNumber.textContent = String(rankIndex + 1).padStart(2, "0");
    if (newBest) newBest.hidden = !state.isNewBest;

    const wrong = state.answers.filter((answer) => !answer.correct);
    const reviewList = $("#reviewList");
    if (reviewList) {
      if (!wrong.length) {
        reviewList.innerHTML = '<p class="review-empty">' + escapeHtml(t("result_clean")) + "</p>";
      } else {
        reviewList.innerHTML = wrong.map((answer) => {
          const question = QUESTIONS.find((item) => item.id === answer.qid);
          if (!question) return "";
          const correctAnswer = question.opts[state.lang][question.correct];
          const order = Array.isArray(answer.optionOrder) ? answer.optionOrder : [];
          const correctPosition = order.indexOf(question.correct);
          const letter = String.fromCharCode(65 + Math.max(0, correctPosition));

          return '<div class="review-item">' +
            '<div class="review-answer"><span class="review-letter">' + letter + "</span>" +
            '<span class="review-text">' + escapeHtml(correctAnswer) + "</span></div>" +
            '<p class="review-exp">' + escapeHtml(question.exp[state.lang]) + "</p>" +
          "</div>";
        }).join("");
      }
    }
  }

  async function shareResult() {
    const total = state.questions.length;
    const rank = t("rank_" + getRankIndex(state.correctCount, total));
    const text = t("share_text", {
      score: formatNumber(state.score),
      correct: state.correctCount,
      total,
      rank
    });

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        copied = fallbackCopy(text);
      }
    } catch {
      copied = fallbackCopy(text);
    }
    showToast(t(copied ? "toast_copied" : "toast_copy_fail"));
  }

  function fallbackCopy(text) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Codex
     ------------------------------------------------------------------------ */

  function accountCode(text) {
    const cleaned = String(text)
      .replace(/art\.\s*L?\d+(?:-\d+)?/gi, " ")
      .replace(/\b\d+(?:[.,]\d+)?\s*%/g, " ")
      .replace(/\b\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?\b/g, " ");
    const stop = new Set(["2007", "2014", "2026"]);
    const matches = cleaned.match(/\b\d{2,5}\b/g) || [];
    for (const code of matches) {
      if (stop.has(code)) continue;
      const value = Number(code);
      if (code.length === 4 && value >= 1900 && value <= 2099) continue;
      return code;
    }
    return "";
  }

  function cardAnchor(text) {
    const code = accountCode(text);
    if (code) return { value: code, kind: "code" };
    const ratio = String(text).match(/\b\d+(?:[.,]\d+)?\s*\/\s*\d+(?:[.,]\d+)?\b/);
    if (ratio) return { value: ratio[0].replace(/\s+/g, ""), kind: "ratio" };
    const percent = String(text).match(/\b\d+(?:[.,]\d+)?\s*%/);
    if (percent) return { value: percent[0].replace(/\s+/g, ""), kind: "percent" };
    return { value: "", kind: "" };
  }

  function ruleCard(kind, label, text) {
    const anchor = cardAnchor(text);
    let body = String(text);
    if (anchor.kind === "code") {
      body = body.replace(new RegExp("^\\s*" + anchor.value + "\\s*[=:–\\-)]?\\s*"), "").trim() || String(text);
      body = body.charAt(0).toUpperCase() + body.slice(1);
    }
    return '<div class="codex-rule codex-rule-' + kind + '">' +
      (anchor.value ? '<span class="rule-code">' + escapeHtml(anchor.value) + "</span>" : "") +
      '<div class="rule-label"><span class="mini-flag ' + kind + '"></span>' + escapeHtml(label) + "</div>" +
      "<p>" + escapeHtml(body) + "</p>" +
    "</div>";
  }

  function codexRuleCards(item) {
    return ruleCard("es", t("codex_spain"), item.spain[state.lang]) +
      ruleCard("fr", t("codex_france"), item.france[state.lang]);
  }

  function codexRulesMarkup(item) {
    return '<div class="codex-rules">' + codexRuleCards(item) + "</div>";
  }

  function codexSectionMarkup(item) {
    return '<div class="codex-section-card">' +
      '<span class="glance-label">' + escapeHtml(t("codex_section")) + "</span>" +
      '<strong style="--cat-color:' + CATS[item.cat].color + '">' + escapeHtml(t("cat_" + item.cat)) + "</strong>" +
      "<p>" + escapeHtml(t("cat_desc_" + item.cat)) + "</p>" +
    "</div>";
  }

  function codexRelatedMarkup(item) {
    const related = CODEX
      .filter((entry) => entry.cat === item.cat && entry.id !== item.id)
      .slice(0, 3);
    if (!related.length) return "";
    return '<div class="codex-related">' +
      '<span class="glance-label">' + escapeHtml(t("codex_related")) + "</span>" +
      '<div class="related-links">' + related.map((entry) =>
        '<button type="button" class="related-link" data-codex-id="' + entry.id + '">' +
          '<span class="related-dot" style="--cat-color:' + CATS[entry.cat].color + '"></span>' +
          escapeHtml(entry.title[state.lang]) +
        "</button>"
      ).join("") + "</div>" +
    "</div>";
  }

  function codexDetailGrid(item) {
    return '<div class="codex-card-grid">' +
      codexRuleCards(item) +
      '<div class="codex-why codex-why-card"><strong>' + escapeHtml(t("codex_why")) + ":</strong> " +
        escapeHtml(item.why[state.lang]) +
      "</div>" +
      codexSectionMarkup(item) +
      codexRelatedMarkup(item) +
    "</div>";
  }

  function codexCardMarkup(item) {
    return '<article class="codex-card" style="--cat-color:' + CATS[item.cat].color + '">' +
      '<div class="codex-card-head">' +
        '<span class="codex-cat">' + escapeHtml(t("cat_" + item.cat)) + "</span>" +
      "</div>" +
      "<h2>" + escapeHtml(item.title[state.lang]) + "</h2>" +
      codexRulesMarkup(item) +
      '<div class="codex-why"><strong>' + escapeHtml(t("codex_why")) + ":</strong> " +
        escapeHtml(item.why[state.lang]) +
      "</div>" +
    "</article>";
  }

  function renderCodex() {
    const filter = $("#codexFilter");
    const topic = $("#codexTopic");
    const list = $("#codexList");
    const detail = $("#codexDetail");
    const empty = $("#codexEmpty");
    const layout = $("#codexLayout");
    const print = $("#codexPrint");
    if (!filter || !list || !detail || !empty) return;

    const filters = ["all", ...CAT_LIST];
    filter.innerHTML = filters.map((value) =>
      '<option value="' + value + '">' +
      escapeHtml(t(value === "all" ? "codex_all" : "cat_" + value)) +
      "</option>"
    ).join("");
    filter.value = state.codexFilter;

    const query = state.codexQuery.trim().toLowerCase();
    const items = CODEX.filter((item) => {
      if (state.codexFilter !== "all" && item.cat !== state.codexFilter) return false;
      if (!query) return true;
      const haystack = [
        item.title[state.lang],
        item.spain[state.lang],
        item.france[state.lang],
        item.why[state.lang]
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    if (items.length && !items.some((item) => item.id === state.codexSelected)) {
      state.codexSelected = items[0].id;
    }

    empty.hidden = items.length > 0;
    if (layout) layout.hidden = items.length === 0;

    if (topic) {
      topic.innerHTML = items.map((item) =>
        '<option value="' + item.id + '">' + escapeHtml(item.title[state.lang]) + "</option>"
      ).join("");
      if (state.codexSelected) topic.value = state.codexSelected;
    }

    list.innerHTML = items.map((item) => {
      const active = item.id === state.codexSelected;
      const index = CODEX.indexOf(item) + 1;
      return '<button type="button" class="codex-list-item' + (active ? " is-active" : "") +
        '" data-codex-id="' + item.id + '" style="--cat-color:' + CATS[item.cat].color + '" role="option" aria-selected="' + active + '">' +
        '<span class="codex-list-index">' + String(index).padStart(2, "0") + "</span>" +
        '<span class="codex-dot" style="--cat-color:' + CATS[item.cat].color + '"></span>' +
        '<span class="codex-list-title">' + escapeHtml(item.title[state.lang]) + "</span>" +
      "</button>";
    }).join("");

    const selected = CODEX.find((item) => item.id === state.codexSelected) || items[0];
    if (selected) {
      const selectedIndex = CODEX.indexOf(selected) + 1;
      detail.style.setProperty("--cat-color", CATS[selected.cat].color);
      detail.dataset.index = String(selectedIndex).padStart(2, "0");
      detail.innerHTML =
        '<div class="codex-detail-top">' +
          '<span class="codex-cat">' + escapeHtml(t("cat_" + selected.cat)) + "</span>" +
          '<span class="codex-index">' + String(selectedIndex).padStart(2, "0") + " / " + String(CODEX.length).padStart(2, "0") + "</span>" +
        "</div>" +
        "<h2>" + escapeHtml(selected.title[state.lang]) + "</h2>" +
        codexDetailGrid(selected) +
        '<div class="codex-detail-foot"><span>PGC 2007</span><span>PCG 2014</span></div>';
    } else {
      detail.innerHTML = "";
      detail.dataset.index = "";
    }

    if (print) print.innerHTML = CODEX.map(codexCardMarkup).join("");
  }

  /* ------------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------------ */

  function openModal(name) {
    closeAllModals();
    const backdrop = document.getElementById(name + "Modal");
    if (!backdrop) return;

    if (state.screen === "play" && state.mode === "challenge" && !state.answered && state.timerId) {
      state.remaining = Math.max(0, state.deadline - performance.now());
      state.paused = true;
      state.pausedByModal = true;
    }

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const focusTarget = backdrop.querySelector("button");
    if (focusTarget) {
      window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 40);
    }
  }

  function maybeResumeFromModalPause() {
    if (!state.pausedByModal) return;
    if (document.querySelector(".modal-backdrop:not([hidden])")) return;
    state.pausedByModal = false;
    if (!document.hidden) {
      state.paused = false;
      state.deadline = performance.now() + state.remaining;
    }
  }

  function closeModal(name) {
    const backdrop = document.getElementById(name + "Modal");
    if (!backdrop) return;
    backdrop.hidden = true;
    if (!document.querySelector(".modal-backdrop:not([hidden])")) {
      document.body.style.overflow = "";
      maybeResumeFromModalPause();
    }
  }

  function closeAllModals() {
    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.hidden = true;
    });
    document.body.style.overflow = "";
    maybeResumeFromModalPause();
  }

  /* ------------------------------------------------------------------------
     Sound
     ------------------------------------------------------------------------ */

  let audioCtx = null;

  function ensureAudio() {
    if (!state.sound) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(frequency, duration = 0.12, type = "sine", gain = 0.05, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const volume = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.connect(volume);
    volume.connect(ctx.destination);
    const start = ctx.currentTime + delay;
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(gain, start + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playCorrect() {
    if (!state.sound) return;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      tone(frequency, 0.13, "sine", 0.06, index * 0.075);
    });
  }

  function playWrong() {
    if (!state.sound) return;
    tone(196, 0.16, "sawtooth", 0.04, 0);
    tone(146.83, 0.22, "sawtooth", 0.035, 0.1);
  }

  function playClick() {
    tone(440, 0.05, "triangle", 0.03);
  }

  function playTick() {
    tone(880, 0.04, "square", 0.016);
  }

  function playFinish(good) {
    if (!state.sound) return;
    const notes = good ? [523.25, 659.25, 783.99, 1046.5] : [392, 329.63, 261.63];
    notes.forEach((frequency, index) => {
      tone(frequency, 0.16, "sine", 0.05, index * 0.1);
    });
  }

  /* ------------------------------------------------------------------------
     Confetti
     ------------------------------------------------------------------------ */

  let confettiCanvas = null;
  let confettiCtx = null;
  let confettiParticles = [];
  let confettiFrame = null;

  function resizeConfetti() {
    confettiCanvas = $("#confetti");
    if (!confettiCanvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    confettiCanvas.width = Math.floor(window.innerWidth * dpr);
    confettiCanvas.height = Math.floor(window.innerHeight * dpr);
    confettiCtx = confettiCanvas.getContext("2d");
    if (confettiCtx) {
      confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function launchConfetti(count) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!confettiCtx) resizeConfetti();
    if (!confettiCtx) return;

    const colors = ["#e0b15d", "#f3cf82", "#c8102e", "#2456a6", "#2f9e72", "#f7f2e6"];
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 7;
      confettiParticles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 90,
        y: window.innerHeight * 0.28,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        width: 5 + Math.random() * 7,
        height: 3 + Math.random() * 6,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }

    if (!confettiFrame) {
      confettiFrame = window.requestAnimationFrame(animateConfetti);
    }
  }

  function animateConfetti() {
    if (!confettiCtx) {
      confettiFrame = null;
      return;
    }
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    confettiParticles.forEach((particle) => {
      particle.vy += 0.18;
      particle.vx *= 0.995;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.rotation += particle.spin;
      particle.life -= 0.006;

      confettiCtx.save();
      confettiCtx.translate(particle.x, particle.y);
      confettiCtx.rotate(particle.rotation);
      confettiCtx.globalAlpha = Math.max(0, particle.life);
      confettiCtx.fillStyle = particle.color;
      confettiCtx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
      confettiCtx.restore();
    });

    confettiParticles = confettiParticles.filter((particle) =>
      particle.life > 0 && particle.y < window.innerHeight + 50
    );

    if (confettiParticles.length) {
      confettiFrame = window.requestAnimationFrame(animateConfetti);
    } else {
      confettiFrame = null;
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ------------------------------------------------------------------------
     Actions and events
     ------------------------------------------------------------------------ */

  function handleAction(action) {
    switch (action) {
      case "home":
        closeAllModals();
        stopTimer();
        showScreen("home");
        break;
      case "codex":
        closeAllModals();
        stopTimer();
        showScreen("codex");
        break;
      case "how":
        openModal("how");
        break;
      case "start-challenge":
        startRun("challenge");
        break;
      case "start-practice":
        startRun("practice");
        break;
      case "quit":
        openModal("quit");
        break;
      case "quit-confirm":
        closeAllModals();
        stopTimer();
        showScreen("home");
        break;
      case "next":
        nextQuestion();
        break;
      case "play-again":
        startRun(state.mode);
        break;
      case "share":
        shareResult();
        break;
      case "print":
        window.print();
        break;
      default:
        break;
    }
  }

  function setupEvents() {
    $$("[data-lang-btn]").forEach((button) => {
      button.addEventListener("click", () => setLang(button.dataset.langBtn));
    });

    const soundBtn = $("#soundBtn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        state.sound = !state.sound;
        savePrefs();
        updateSoundButton();
        if (state.sound) playClick();
        showToast(t(state.sound ? "toast_sound_on" : "toast_sound_off"));
      });
    }

    $$("[data-power]").forEach((button) => {
      button.addEventListener("click", () => usePower(button.dataset.power));
    });

    const codexFilter = $("#codexFilter");
    if (codexFilter && !codexFilter.dataset.bound) {
      codexFilter.dataset.bound = "1";
      codexFilter.addEventListener("change", (event) => {
        state.codexFilter = event.target.value;
        renderCodex();
      });
    }

    const codexTopic = $("#codexTopic");
    if (codexTopic && !codexTopic.dataset.bound) {
      codexTopic.dataset.bound = "1";
      codexTopic.addEventListener("change", (event) => {
        state.codexSelected = event.target.value;
        renderCodex();
      });
    }

    const codexList = $("#codexList");
    if (codexList && !codexList.dataset.bound) {
      codexList.dataset.bound = "1";
      codexList.addEventListener("click", (event) => {
        const button = event.target.closest("[data-codex-id]");
        if (!button) return;
        state.codexSelected = button.dataset.codexId;
        renderCodex();
      });
    }

    const codexDetail = $("#codexDetail");
    if (codexDetail && !codexDetail.dataset.bound) {
      codexDetail.dataset.bound = "1";
      codexDetail.addEventListener("click", (event) => {
        const button = event.target.closest("[data-codex-id]");
        if (!button) return;
        state.codexSelected = button.dataset.codexId;
        renderCodex();
      });
    }

    const codexSearch = $("#codexSearch");
    if (codexSearch && !codexSearch.dataset.bound) {
      codexSearch.dataset.bound = "1";
      codexSearch.addEventListener("input", (event) => {
        state.codexQuery = event.target.value;
        renderCodex();
      });
    }

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) closeAllModals();
      });
    });

    document.addEventListener("click", (event) => {
      const closer = event.target.closest("[data-close]");
      if (closer) {
        closeModal(closer.dataset.close);
        return;
      }
      const actionElement = event.target.closest("[data-action]");
      if (!actionElement) return;
      handleAction(actionElement.dataset.action);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllModals();
        return;
      }
      if (document.querySelector(".modal-backdrop:not([hidden])")) return;
      if (state.screen !== "play") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }

      if (state.answered) {
        if (event.key === "Enter" || event.key === " ") {
          if (document.activeElement === $("#nextBtn")) return;
          event.preventDefault();
          nextQuestion();
        }
        return;
      }

      if (["1", "2", "3", "4"].includes(event.key)) {
        const buttons = $$("#answers .answer");
        const button = buttons[Number(event.key) - 1];
        if (button && !button.disabled) {
          event.preventDefault();
          chooseAnswer(Number(button.dataset.real));
        }
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "h") {
        event.preventDefault();
        usePower("hint");
      } else if (key === "f") {
        event.preventDefault();
        usePower("freeze");
      } else if (key === "x") {
        event.preventDefault();
        usePower("fifty");
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (state.screen !== "play" || state.mode !== "challenge" || state.answered) return;
      if (document.hidden) {
        state.paused = true;
        state.remaining = Math.max(0, state.deadline - performance.now());
      } else if (!document.querySelector(".modal-backdrop:not([hidden])")) {
        state.paused = false;
        state.deadline = performance.now() + state.remaining;
      }
    });

    window.addEventListener("resize", resizeConfetti);
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  function init() {
    state.lang = saved.lang || detectLang();
    state.sound = saved.sound !== false;
    applyI18n();
    renderHomeStats();
    setupEvents();
    resizeConfetti();
    showScreen("home");
  }

  init();
})();
