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

const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
let activePage = "digital";
let selectedMinutes = 25;
let focusTotalSeconds = selectedMinutes * 60;
let focusRemainingSeconds = focusTotalSeconds;
let focusTimer = null;
let isPaused = false;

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

buildCalendar();
updateSelectedDuration();
updateClock();
fitDisplayText();
new ResizeObserver(fitDisplayText).observe(document.querySelector(".screen"));
setInterval(updateClock, 1000);
