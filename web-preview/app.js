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
const batteryFill = document.getElementById("batteryFill");
const pauseButton = document.getElementById("pauseButton");
const endButton = document.getElementById("endButton");
const completionPanel = document.getElementById("completionPanel");
const repeatButton = document.getElementById("repeatButton");
const returnButton = document.getElementById("returnButton");
const screenElement = document.querySelector(".screen");

const particleCanvas = document.getElementById("particleCanvas");
const particleContext = particleCanvas.getContext("2d");

const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const englishWeekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const segmentMap = {
  0: ["a", "b", "c", "d", "e", "f"],
  1: ["b", "c"],
  2: ["a", "b", "g", "e", "d"],
  3: ["a", "b", "g", "c", "d"],
  4: ["f", "g", "b", "c"],
  5: ["a", "f", "g", "c", "d"],
  6: ["a", "f", "g", "e", "c", "d"],
  7: ["a", "b", "c"],
  8: ["a", "b", "c", "d", "e", "f", "g"],
  9: ["a", "b", "c", "d", "f", "g"],
};
const PARTICLE_DURATION = 3000;
const PARTICLE_COUNT = 520;
const particlePalette = [
  { hue: 88, saturation: 90, lightness: 76 },
  { hue: 158, saturation: 88, lightness: 70 },
  { hue: 190, saturation: 94, lightness: 72 },
  { hue: 224, saturation: 94, lightness: 76 },
  { hue: 270, saturation: 88, lightness: 78 },
  { hue: 318, saturation: 92, lightness: 76 },
  { hue: 28, saturation: 96, lightness: 70 },
  { hue: 48, saturation: 96, lightness: 76 },
];
let activePage = "digital";
let selectedMinutes = 25;
let focusTotalSeconds = selectedMinutes * 60;
let focusRemainingSeconds = focusTotalSeconds;
let focusTimer = null;
let isPaused = false;
let particleDpr = 1;
let particleAnimation = null;
const clickParticles = [];

function setBatteryLevel(level) {
  const normalized = Math.min(1, Math.max(0, Number(level) || 0));
  batteryFill.style.height = `${Math.round(normalized * 100)}%`;
}

function bindBatteryStatus() {
  setBatteryLevel(1);

  if (!("getBattery" in navigator)) {
    return;
  }

  navigator.getBattery().then((battery) => {
    const updateBattery = () => setBatteryLevel(battery.level);
    updateBattery();
    battery.addEventListener("levelchange", updateBattery);
    battery.addEventListener("chargingchange", updateBattery);
  }).catch(() => {
    setBatteryLevel(1);
  });
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function formatClockTime(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function createDigit(value) {
  const digit = document.createElement("span");
  digit.className = "seg-digit";
  digit.setAttribute("aria-hidden", "true");
  const activeSegments = new Set(segmentMap[value] ?? []);

  ["a", "b", "c", "d", "e", "f", "g"].forEach((segmentName) => {
    const segment = document.createElement("span");
    segment.className = `seg seg-${segmentName}`;
    if (activeSegments.has(segmentName)) {
      segment.classList.add("is-on");
    }
    digit.append(segment);
  });

  return digit;
}

function createColon() {
  const colon = document.createElement("span");
  colon.className = "seg-colon";
  colon.setAttribute("aria-hidden", "true");
  colon.append(document.createElement("span"), document.createElement("span"));
  return colon;
}

function renderSevenSegmentTime(value) {
  digitalTime.replaceChildren();
  digitalTime.setAttribute("aria-label", value);

  [...value].forEach((character) => {
    digitalTime.append(character === ":" ? createColon() : createDigit(character));
  });
}



function resizeParticleCanvas() {
  const rect = screenElement.getBoundingClientRect();
  particleDpr = window.devicePixelRatio || 1;
  particleCanvas.width = Math.round(rect.width * particleDpr);
  particleCanvas.height = Math.round(rect.height * particleDpr);
  particleCanvas.style.width = `${rect.width}px`;
  particleCanvas.style.height = `${rect.height}px`;
  particleContext.setTransform(particleDpr, 0, 0, particleDpr, 0, 0);
}

function drawClickParticles() {
  const now = performance.now();
  const rect = screenElement.getBoundingClientRect();
  particleContext.clearRect(0, 0, rect.width, rect.height);
  particleContext.globalCompositeOperation = "lighter";

  for (let index = clickParticles.length - 1; index >= 0; index -= 1) {
    const particle = clickParticles[index];
    const rawProgress = (now - particle.startedAt) / PARTICLE_DURATION;
    const progress = Math.min(1, Math.max(0, (rawProgress - particle.delay) / (1 - particle.delay)));

    if (progress >= 1) {
      clickParticles.splice(index, 1);
      continue;
    }

    if (progress <= 0) {
      continue;
    }

    const rush = progress * progress * (3 - 2 * progress);
    const travel = particle.distance * rush;
    const angle = particle.angle + particle.drift * (1 - rush) * 0.002;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = particle.originX + cos * travel;
    const y = particle.originY + sin * travel;
    const previousTravel = Math.max(0, particle.distance * Math.pow(Math.max(0, progress - 0.045), 2));
    const previousX = particle.originX + cos * previousTravel;
    const previousY = particle.originY + sin * previousTravel;
    const alpha = Math.sin(progress * Math.PI) * particle.twinkle;
    const radius = particle.size * (0.35 + rush * 3.8);

    particleContext.strokeStyle = `hsla(${particle.hue}, ${particle.saturation}%, ${particle.lightness}%, ${alpha * 0.72})`;
    particleContext.lineWidth = Math.max(0.7, radius * 0.42);
    particleContext.beginPath();
    particleContext.moveTo(previousX, previousY);
    particleContext.lineTo(x, y);
    particleContext.stroke();

    particleContext.fillStyle = `hsla(${particle.hue}, ${Math.min(100, particle.saturation + 4)}%, ${Math.min(96, particle.lightness + 8)}%, ${alpha})`;
    particleContext.beginPath();
    particleContext.arc(x, y, radius, 0, Math.PI * 2);
    particleContext.fill();
  }

  particleContext.globalAlpha = 1;
  particleContext.shadowBlur = 0;
  particleContext.globalCompositeOperation = "source-over";

  if (clickParticles.length > 0) {
    particleAnimation = requestAnimationFrame(drawClickParticles);
  } else {
    particleAnimation = null;
  }
}

function spawnClickParticles(event) {
  const rect = screenElement.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const maxDistance = Math.hypot(rect.width, rect.height);
  const count = rect.width < 760 ? 360 : PARTICLE_COUNT;
  const startedAt = performance.now();

  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const palette = particlePalette[Math.floor(Math.random() * particlePalette.length)];
    const isWhiteSpark = Math.random() < 0.08;
    clickParticles.push({
      startedAt,
      angle,
      originX: x + (Math.random() - 0.5) * 12,
      originY: y + (Math.random() - 0.5) * 12,
      distance: maxDistance * (0.38 + Math.random() * 0.95),
      drift: (Math.random() - 0.5) * 38,
      delay: Math.random() * 0.22,
      size: 0.6 + Math.random() * 2.1,
      hue: palette.hue + (Math.random() - 0.5) * 12,
      saturation: isWhiteSpark ? 18 : palette.saturation,
      lightness: isWhiteSpark ? 94 : palette.lightness + (Math.random() - 0.5) * 8,
      twinkle: 0.62 + Math.random() * 0.38,
    });
  }

  if (!particleAnimation) {
    particleAnimation = requestAnimationFrame(drawClickParticles);
  }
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

  // Show date label only on digital page
  dateLabel.style.display = pageName === "digital" ? "inline-block" : "none";

  // Controls are always visible to match Android
  document.querySelector(".display-controls").hidden = false;
}

function updateClock() {
  const now = new Date();
  renderSevenSegmentTime(formatClockTime(now));
  dateLabel.textContent = `${englishWeekdays[now.getDay()]}  ${now.getMonth() + 1} / ${now.getDate()}`;

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;
  secondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minutes * 6}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hours * 30}deg)`;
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
}

function completeFocus() {
  clearFocusTimer();
  focusRemainingSeconds = 0;
  renderFocus();
  completionPanel.hidden = false;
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
    return;
  }
  isPaused = !isPaused;
  renderFocus();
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
screenElement.addEventListener("pointerdown", spawnClickParticles);
window.addEventListener("resize", () => {
  resizeParticleCanvas();
});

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

buildCalendar();
updateSelectedDuration();
updateClock();
resizeParticleCanvas();
bindBatteryStatus();

setInterval(updateClock, 1000);
