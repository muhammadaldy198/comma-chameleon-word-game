import { ROUNDS } from "./rounds-data.js";

const $ = (id) => document.getElementById(id);
const els = {
  score: $("score"),
  streak: $("streak"),
  lives: $("lives"),
  timer: $("timer"),
  roundLabel: $("round-label"),
  difficulty: $("difficulty"),
  progress: $("progress"),
  target: $("target-text"),
  sentence: $("sentence"),
  feedback: $("feedback"),
  feedbackText: $("feedback-text"),
  next: $("next-button"),
  plainMeaning: $("plain-meaning"),
  chosenMeaning: $("chosen-meaning"),
  overlay: $("overlay"),
  overlayTitle: $("overlay-title"),
  overlayCopy: $("overlay-copy"),
  finalStats: $("final-stats"),
  start: $("start-button"),
  restart: $("restart-button")
};

const ROUND_SECONDS = 20;
let state = freshState();
let timerId = null;

function freshState() {
  return {
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: 3,
    correct: 0,
    answered: 0,
    seconds: ROUND_SECONDS,
    locked: true,
    started: false,
    finished: false
  };
}

function currentRound() {
  return ROUNDS[state.roundIndex];
}

function renderScoreboard() {
  els.score.textContent = state.score.toLocaleString("en-US");
  els.streak.textContent = `×${state.streak}`;
  els.lives.textContent = "●".repeat(Math.max(0, state.lives)) + "○".repeat(Math.max(0, 3 - state.lives));
  els.timer.textContent = state.seconds;
  els.timer.classList.toggle("danger", state.seconds <= 5 && !state.locked);
}

function renderProgress() {
  els.progress.replaceChildren(...ROUNDS.map((_, index) => {
    const bar = document.createElement("i");
    if (index < state.roundIndex || state.finished) bar.className = "done";
    else if (index === state.roundIndex) bar.className = "current";
    return bar;
  }));
}

function sentenceWithComma(round, gap) {
  return round.words.map((word, index) => word + (index + 1 === gap ? "," : "")).join(" ") + ".";
}

function renderSentence(selectedGap = null, revealAnswer = false) {
  const round = currentRound();
  const nodes = [];

  round.words.forEach((word, index) => {
    const wordNode = document.createElement("span");
    wordNode.className = "word";
    wordNode.textContent = word;
    nodes.push(wordNode);

    const gap = index + 1;
    if (gap < round.words.length) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gap";
      button.dataset.gap = String(gap);
      button.dataset.key = String(gap);
      button.setAttribute("aria-label", `Put the comma after ${word}, gap ${gap}`);
      button.innerHTML = '<span class="comma" aria-hidden="true">,</span>';
      button.disabled = state.locked;
      if (gap === selectedGap) button.classList.add("selected", gap === round.answer ? "correct" : "wrong");
      if (revealAnswer && gap === round.answer && gap !== selectedGap) button.classList.add("selected", "correct");
      button.addEventListener("click", () => chooseGap(gap));
      button.addEventListener("mouseenter", () => previewGap(gap));
      button.addEventListener("focus", () => previewGap(gap));
      nodes.push(button);
    }
  });

  const period = document.createElement("span");
  period.className = "word";
  period.textContent = ".";
  nodes.push(period);
  els.sentence.replaceChildren(...nodes);
}

function previewGap(gap) {
  if (state.locked) return;
  const round = currentRound();
  els.chosenMeaning.textContent = `“${sentenceWithComma(round, gap)}”`;
}

function setFeedback(kind, badge, text, showNext = false) {
  els.feedback.className = `feedback ${kind}`;
  els.feedback.querySelector(".feedback-badge").textContent = badge;
  els.feedbackText.textContent = text;
  els.next.hidden = !showNext;
  els.next.textContent = state.roundIndex === ROUNDS.length - 1 || state.lives <= 0
    ? "SEE FINAL SCORE →"
    : "NEXT SENTENCE →";
}

function renderRound() {
  const round = currentRound();
  state.seconds = ROUND_SECONDS;
  state.locked = false;
  els.roundLabel.textContent = `ROUND ${state.roundIndex + 1} / ${ROUNDS.length}`;
  els.difficulty.textContent = round.level;
  els.target.textContent = round.target;
  els.plainMeaning.textContent = round.plain;
  els.chosenMeaning.textContent = "Choose a gap to reveal the twist.";
  renderProgress();
  renderScoreboard();
  renderSentence();
  setFeedback("neutral", "?", "Click a glowing gap — or press its number key.");
  startTimer();
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    if (state.locked || !state.started || state.finished) return;
    state.seconds -= 1;
    renderScoreboard();
    if (state.seconds <= 0) timeOut();
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) window.clearInterval(timerId);
  timerId = null;
}

function chooseGap(gap) {
  if (state.locked || !state.started || state.finished) return;
  const round = currentRound();
  const isCorrect = gap === round.answer;
  state.locked = true;
  state.answered += 1;
  stopTimer();

  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25 + state.seconds * 5;
    state.score += points;
    els.chosenMeaning.textContent = round.outcomes[gap];
    setFeedback("correct", "✓", `Saved! +${points} points. ${round.lesson}`, true);
  } else {
    state.streak = 0;
    state.lives -= 1;
    els.chosenMeaning.textContent = round.outcomes[gap];
    setFeedback("wrong", "×", `${round.outcomes[gap]} ${round.lesson}`, true);
  }

  renderScoreboard();
  renderSentence(gap, true);
}

function timeOut() {
  if (state.locked) return;
  const round = currentRound();
  state.locked = true;
  state.answered += 1;
  state.streak = 0;
  state.lives -= 1;
  state.seconds = 0;
  stopTimer();
  els.chosenMeaning.textContent = round.outcomes[round.answer];
  setFeedback("wrong", "◷", `Time! The comma belonged after “${round.words[round.answer - 1]}.” ${round.lesson}`, true);
  renderScoreboard();
  renderSentence(null, true);
}

function nextRound() {
  if (!state.locked) return;
  if (state.lives <= 0 || state.roundIndex >= ROUNDS.length - 1) {
    finishGame();
    return;
  }
  state.roundIndex += 1;
  renderRound();
}

function gradeForScore() {
  if (state.correct === 10) return ["Certified Comma Chameleon", "Every sentence survived. Grandma, the dog, the seals, and the kids all send their thanks."];
  if (state.correct >= 8) return ["Grammar Gecko", "Sharp eyes, quick comma, only a few meanings escaped."];
  if (state.correct >= 6) return ["Punctuation Pupil", "The comma is learning to land where it matters."];
  if (state.correct >= 4) return ["Meaning Menace", "Several sentences meant something alarming, but the rescue work has begun."];
  return ["Chaos Comma", "The sentences are still dangerous. One more run will tame them."];
}

function finishGame() {
  state.finished = true;
  state.locked = true;
  stopTimer();
  renderProgress();
  renderScoreboard();
  const [grade, copy] = gradeForScore();
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  els.overlayTitle.textContent = grade;
  els.overlayCopy.textContent = copy;
  els.finalStats.hidden = false;
  els.finalStats.innerHTML = `
    <div><span>SCORE</span><strong>${state.score.toLocaleString("en-US")}</strong></div>
    <div><span>RESCUED</span><strong>${state.correct}/${ROUNDS.length}</strong></div>
    <div><span>ACCURACY</span><strong>${accuracy}%</strong></div>
    <div><span>BEST STREAK</span><strong>×${state.bestStreak}</strong></div>`;
  els.start.textContent = "PLAY AGAIN →";
  els.overlay.hidden = false;
}

function startGame() {
  state = freshState();
  state.started = true;
  els.overlay.hidden = true;
  els.finalStats.hidden = true;
  renderRound();
}

function showStart() {
  state = freshState();
  stopTimer();
  els.overlayTitle.textContent = "Can one comma save Grandma?";
  els.overlayCopy.textContent = "Read the target, place the comma, and stop ten sentences from meaning the wrong thing.";
  els.finalStats.hidden = true;
  els.start.textContent = "START RESCUING →";
  els.overlay.hidden = false;
  els.roundLabel.textContent = `ROUND 1 / ${ROUNDS.length}`;
  els.difficulty.textContent = ROUNDS[0].level;
  els.target.textContent = ROUNDS[0].target;
  els.plainMeaning.textContent = ROUNDS[0].plain;
  els.chosenMeaning.textContent = "Choose a gap to reveal the twist.";
  renderProgress();
  renderScoreboard();
  renderSentence();
  setFeedback("neutral", "?", "Click a glowing gap — or press its number key.");
}

els.start.addEventListener("click", startGame);
els.restart.addEventListener("click", startGame);
els.next.addEventListener("click", nextRound);

window.addEventListener("keydown", (event) => {
  if (!els.overlay.hidden && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    startGame();
    return;
  }
  if (event.key === "Enter" && state.locked && state.started && !state.finished) {
    event.preventDefault();
    nextRound();
    return;
  }
  const gap = Number(event.key);
  if (Number.isInteger(gap) && gap >= 1 && gap <= 9) chooseGap(gap);
});

// Screenshot states are ordinary game states, arranged for the dossier.
const shot = new URLSearchParams(window.location.search).get("shot");
if (shot === "play" || shot === "feedback" || shot === "late" || shot === "end") {
  state = freshState();
  state.started = true;
  els.overlay.hidden = true;

  if (shot === "play") {
    state.roundIndex = 3;
    state.score = 475;
    state.streak = 3;
    state.bestStreak = 3;
    state.correct = 3;
    state.answered = 3;
    renderRound();
    state.seconds = 16;
    renderScoreboard();
    previewGap(4);
  } else if (shot === "feedback") {
    state.roundIndex = 0;
    renderRound();
    state.seconds = 17;
    chooseGap(2);
  } else if (shot === "late") {
    state.roundIndex = 8;
    state.score = 1425;
    state.streak = 5;
    state.bestStreak = 5;
    state.correct = 8;
    state.answered = 8;
    renderRound();
    state.seconds = 14;
    renderScoreboard();
    previewGap(4);
  } else {
    state.roundIndex = 9;
    state.score = 1875;
    state.streak = 7;
    state.bestStreak = 7;
    state.correct = 9;
    state.answered = 10;
    state.lives = 2;
    els.target.textContent = ROUNDS[9].target;
    els.plainMeaning.textContent = ROUNDS[9].plain;
    els.chosenMeaning.textContent = ROUNDS[9].outcomes[9];
    renderSentence(9, true);
    finishGame();
  }
} else {
  showStart();
}
