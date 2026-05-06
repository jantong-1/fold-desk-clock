const digitalTime = document.getElementById("digitalTime");
const digitalStatus = document.getElementById("digitalStatus");
const dateLabel = document.getElementById("dateLabel");
const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");
const monthTitle = document.getElementById("monthTitle");
const calendarGrid = document.getElementById("calendarGrid");
const digitalButton = document.getElementById("digitalButton");
const calendarButton = document.getElementById("calendarButton");
const openSetupButton = document.getElementById("openSetupButton");
const setupOverlay = document.getElementById("setupOverlay");
const closeSetupButton = document.getElementById("closeSetupButton");
const cancelSetupButton = document.getElementById("cancelSetupButton");
const selectedDuration = document.getElementById("selectedDuration");
const quickDurations = document.getElementById("quickDurations");
const minusFive = document.getElementById("minusFive");
const plusFive = document.getElementById("plusFive");
const startFocusButton = document.getElementById("startFocusButton");
const focusTime = document.getElementById("focusTime");
const focusStatus = document.getElementById("focusStatus");
const focusProgress = document.getElementById("focusProgress");
const pauseButton = document.getElementById("pauseButton");
const endButton = document.getElementById("endButton");
const completionPanel = document.getElementById("completionPanel");
const repeatButton = document.getElementById("repeatButton");
const returnButton = document.getElementById("returnButton");
const timeArea = document.querySelector(".time-area");
const focusPage = document.querySelector(".focus-page");
const starfieldCanvas = document.getElementById("starfieldCanvas");
const starfieldContext = starfieldCanvas.getContext("2d");

const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const STARFIELD_DURATION = 3000;
const STARFIELD_PARTICLE_COUNT = 520;
let activePage = "digital";
let selectedMinutes = 25;
let focusTotalSeconds = selectedMinutes * 60;
let focusRemainingSeconds = focusTotalSeconds;
let focusTimer = null;
let isPaused = false;
let starfieldAnimationFrame = null;
let starfieldBursts = [];
let starfieldDpr = 1;

function pad(value) {
  return String(value).padStart(2, "0");
}

function formatClockTime(date) {
  return `${date.getHours()}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${pad(seconds)}`;
}

function showPage(pageName) {
  activePage = pageName;
  document.querySelectorAll(".display-page").forEach((page) => {
    page.classList.toggle("is-active", page.dataset.page === pageName);
  });
  digitalButton.classList.toggle("is-active", pageName === "digital");
  calendarButton.classList.toggle("is-active", pageName === "calendar");
  document.querySelector(".display-controls").hidden = pageName === "focus";
  fitDisplayText();
}

function updateClock() {
  const now = new Date();
  digitalTime.textContent = formatClockTime(now);
  dateLabel.textContent = `${weekdays[now.getDay()]} ${now.getMonth() + 1}/${now.getDate()}`;

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;
  secondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minutes * 6}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hours * 30}deg)`;
  fitDisplayText();
}

function buildCalendar() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  monthTitle.textContent = `${month + 1}月`;
  calendarGrid.replaceChildren();

  for (let index = 0; index < firstDay; index += 1) {
    const empty = document.createElement("span");
    empty.className = "empty";
    empty.textContent = "0";
    calendarGrid.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const cell = document.createElement("span");
    cell.textContent = String(day);
    if (day === today.getDate()) {
      cell.className = "today";
      cell.setAttribute("aria-current", "date");
    }
    calendarGrid.append(cell);
  }
}

function updateSelectedDuration() {
  selectedDuration.textContent = `${selectedMinutes}:00`;
  quickDurations.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-selected", Number(button.dataset.minutes) === selectedMinutes);
  });
}

function openSetup() {
  setupOverlay.hidden = false;
}

function closeSetup() {
  setupOverlay.hidden = true;
}

function setSelectedMinutes(minutes) {
  selectedMinutes = Math.min(180, Math.max(5, minutes));
  updateSelectedDuration();
}

function clearFocusTimer() {
  if (focusTimer) {
    clearInterval(focusTimer);
    focusTimer = null;
  }
}

function renderFocus() {
  focusTime.textContent = formatDuration(focusRemainingSeconds);
  focusStatus.textContent = focusRemainingSeconds === 0 ? "专注完成" : isPaused ? "已暂停" : "专注中";
  pauseButton.textContent = isPaused ? "继续" : "暂停";
  const progress = focusTotalSeconds === 0 ? 0 : (focusRemainingSeconds / focusTotalSeconds) * 100;
  focusProgress.style.width = `${Math.max(0, progress)}%`;
  fitDisplayText();
}

function completeFocus() {
  clearFocusTimer();
  focusRemainingSeconds = 0;
  isPaused = true;
  renderFocus();
  completionPanel.hidden = true;
}

function tickFocus() {
  if (isPaused) {
    return;
  }
  focusRemainingSeconds -= 1;
  if (focusRemainingSeconds <= 0) {
    completeFocus();
    return;
  }
  renderFocus();
}

function startFocus(minutes = selectedMinutes) {
  closeSetup();
  completionPanel.hidden = true;
  selectedMinutes = minutes;
  focusTotalSeconds = selectedMinutes * 60;
  focusRemainingSeconds = focusTotalSeconds;
  isPaused = false;
  clearFocusTimer();
  renderFocus();
  showPage("focus");
  focusTimer = setInterval(tickFocus, 1000);
}

function endFocus() {
  clearFocusTimer();
  completionPanel.hidden = true;
  isPaused = false;
  digitalStatus.textContent = "桌面时钟";
  showPage("digital");
}

function togglePause() {
  if (activePage !== "focus" || focusRemainingSeconds === 0) {
    if (activePage === "focus" && focusRemainingSeconds === 0) {
      startFocus(selectedMinutes);
    }
    return;
  }
  isPaused = !isPaused;
  renderFocus();
}

function fitTextToBox(element, box, maxCqh, minCqh) {
  if (!element || !box) {
    return;
  }
  const boxRect = box.getBoundingClientRect();
  const screenHeight = document.querySelector(".screen").getBoundingClientRect().height;
  let size = screenHeight * maxCqh;
  const minimum = screenHeight * minCqh;
  element.style.fontSize = `${size}px`;
  while ((element.scrollWidth > boxRect.width || element.scrollHeight > boxRect.height) && size > minimum) {
    size -= screenHeight * 0.015;
    element.style.fontSize = `${size}px`;
  }
}

function fitDisplayText() {
  fitTextToBox(digitalTime, timeArea, 0.68, 0.4);
  fitTextToBox(focusTime, focusPage, 0.55, 0.4);
}

function resizeStarfieldCanvas() {
  starfieldDpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.ceil(window.innerWidth * starfieldDpr);
  const height = Math.ceil(window.innerHeight * starfieldDpr);
  if (starfieldCanvas.width !== width || starfieldCanvas.height !== height) {
    starfieldCanvas.width = width;
    starfieldCanvas.height = height;
  }
  starfieldCanvas.style.width = `${window.innerWidth}px`;
  starfieldCanvas.style.height = `${window.innerHeight}px`;
  starfieldContext.setTransform(starfieldDpr, 0, 0, starfieldDpr, 0, 0);
}

function createStarfieldParticle(originX, originY, maxDistance) {
  const angle = Math.random() * Math.PI * 2;
  const distance = maxDistance * (0.38 + Math.random() * 0.95);
  const drift = (Math.random() - 0.5) * 38;
  return {
    angle,
    distance,
    drift,
    delay: Math.random() * 0.22,
    size: 0.6 + Math.random() * 2.1,
    hue: 78 + Math.random() * 54,
    originX: originX + (Math.random() - 0.5) * 12,
    originY: originY + (Math.random() - 0.5) * 12,
    twinkle: 0.62 + Math.random() * 0.38
  };
}

function triggerStarfieldImpact(x, y) {
  resizeStarfieldCanvas();
  const maxDistance = Math.hypot(window.innerWidth, window.innerHeight);
  const particleCount = window.innerWidth < 760 ? 360 : STARFIELD_PARTICLE_COUNT;
  const particles = [];
  for (let index = 0; index < particleCount; index += 1) {
    particles.push(createStarfieldParticle(x, y, maxDistance));
  }
  starfieldBursts.push({
    startedAt: performance.now(),
    particles
  });
  if (starfieldAnimationFrame === null) {
    starfieldAnimationFrame = requestAnimationFrame(renderStarfield);
  }
}

function drawStarfieldParticle(particle, elapsed) {
  const progress = Math.min(1, Math.max(0, (elapsed / STARFIELD_DURATION - particle.delay) / (1 - particle.delay)));
  if (progress <= 0 || progress >= 1) {
    return;
  }

  const rush = progress * progress * (3 - 2 * progress);
  const travel = particle.distance * rush;
  const spreadAngle = particle.angle + particle.drift * (1 - rush) * 0.002;
  const cos = Math.cos(spreadAngle);
  const sin = Math.sin(spreadAngle);
  const x = particle.originX + cos * travel;
  const y = particle.originY + sin * travel;
  const previousTravel = Math.max(0, particle.distance * Math.pow(Math.max(0, progress - 0.045), 2));
  const previousX = particle.originX + cos * previousTravel;
  const previousY = particle.originY + sin * previousTravel;
  const fade = Math.sin(progress * Math.PI);
  const alpha = fade * particle.twinkle;
  const radius = particle.size * (0.35 + rush * 3.8);

  starfieldContext.strokeStyle = `hsla(${particle.hue}, 92%, 78%, ${alpha * 0.72})`;
  starfieldContext.lineWidth = Math.max(0.7, radius * 0.42);
  starfieldContext.beginPath();
  starfieldContext.moveTo(previousX, previousY);
  starfieldContext.lineTo(x, y);
  starfieldContext.stroke();

  starfieldContext.fillStyle = `hsla(${particle.hue}, 96%, 84%, ${alpha})`;
  starfieldContext.beginPath();
  starfieldContext.arc(x, y, radius, 0, Math.PI * 2);
  starfieldContext.fill();
}

function renderStarfield(now) {
  starfieldContext.setTransform(starfieldDpr, 0, 0, starfieldDpr, 0, 0);
  starfieldContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  starfieldContext.globalCompositeOperation = "lighter";

  starfieldBursts = starfieldBursts.filter((burst) => {
    const elapsed = now - burst.startedAt;
    if (elapsed >= STARFIELD_DURATION) {
      return false;
    }
    burst.particles.forEach((particle) => drawStarfieldParticle(particle, elapsed));
    return true;
  });

  starfieldContext.globalCompositeOperation = "source-over";
  if (starfieldBursts.length > 0) {
    starfieldAnimationFrame = requestAnimationFrame(renderStarfield);
    return;
  }

  starfieldContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  starfieldAnimationFrame = null;
}

digitalButton.addEventListener("click", () => showPage("digital"));
calendarButton.addEventListener("click", () => showPage("calendar"));
openSetupButton.addEventListener("click", openSetup);
closeSetupButton.addEventListener("click", closeSetup);
cancelSetupButton.addEventListener("click", closeSetup);
minusFive.addEventListener("click", () => setSelectedMinutes(selectedMinutes - 5));
plusFive.addEventListener("click", () => setSelectedMinutes(selectedMinutes + 5));
startFocusButton.addEventListener("click", () => startFocus(selectedMinutes));
pauseButton.addEventListener("click", togglePause);
endButton.addEventListener("click", endFocus);
repeatButton.addEventListener("click", () => startFocus(selectedMinutes));
returnButton.addEventListener("click", endFocus);

quickDurations.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-minutes]");
  if (!button) {
    return;
  }
  setSelectedMinutes(Number(button.dataset.minutes));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!setupOverlay.hidden) {
      closeSetup();
      return;
    }
    if (activePage === "focus") {
      endFocus();
    }
  }

  if (event.key === " " && activePage === "focus") {
    event.preventDefault();
    togglePause();
  }

  if (activePage !== "focus" && setupOverlay.hidden) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      showPage(activePage === "digital" ? "calendar" : "digital");
    }
  }
});

document.addEventListener("pointerdown", (event) => {
  triggerStarfieldImpact(event.clientX, event.clientY);
}, { capture: true, passive: true });

window.addEventListener("resize", resizeStarfieldCanvas);

buildCalendar();
updateSelectedDuration();
updateClock();
fitDisplayText();
resizeStarfieldCanvas();
new ResizeObserver(fitDisplayText).observe(document.querySelector(".screen"));
setInterval(updateClock, 1000);
