const form = document.querySelector("#grade-form");
const subjectInput = document.querySelector("#subject-input");
const scoreInput = document.querySelector("#score-input");
const errorMsg = document.querySelector("#error-message");
const tableBody = document.querySelector("#grades-body");
const emptyState = document.querySelector("#empty-state");
const countEl = document.querySelector("#count");
const averageEl = document.querySelector("#average");
const highestEl = document.querySelector("#highest");
const lowestEl = document.querySelector("#lowest");
const clearBtn = document.querySelector("#clear-btn");
const calcBtn = document.querySelector("#calc-btn");
const banner = document.querySelector("#result-banner");

const STORAGE_KEY = "grades";

// The data. The page is always drawn from this array.
let grades = [];

const getLetter = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
};

const getAverage = () =>
  grades.reduce((sum, grade) => sum + grade.score, 0) / grades.length;

const saveGrades = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(grades));
};

const renderStats = () => {
  countEl.textContent = grades.length;

  // With no grades there is nothing to average, so show dashes
  if (grades.length === 0) {
    averageEl.textContent = "–";
    highestEl.textContent = "–";
    lowestEl.textContent = "–";
    return;
  }

  const scores = grades.map((grade) => grade.score);

  averageEl.textContent = getAverage().toFixed(1);
  highestEl.textContent = Math.max(...scores);
  lowestEl.textContent = Math.min(...scores);
};

// newIndex is the row to flash. Leave it out when nothing was added.
const render = (newIndex) => {
  tableBody.innerHTML = ""; // start fresh
  banner.className = "banner hidden"; // the old result is out of date

  const scores = grades.map((grade) => grade.score);
  const highest = Math.max(...scores);
  const lowest = Math.min(...scores);

  grades.forEach((grade, index) => {
    const letter = getLetter(grade.score);
    const row = document.createElement("tr");
    row.className = "grade-row border-t border-slate-100";
    row.innerHTML = `
      <td class="subject px-4 py-3"></td>
      <td class="px-4 py-3">${grade.score}</td>
      <td class="px-4 py-3"><span class="letter letter-${letter.toLowerCase()}">${letter}</span></td>
      <td class="px-4 py-3 text-right">
        <button class="delete-btn text-red-500 hover:underline" data-index="${index}">Delete</button>
      </td>
    `;
    // textContent keeps typed text from being read as HTML
    row.querySelector(".subject").textContent = grade.subject;

    // "else" means a single row (or all equal scores) shows as best only
    if (grade.score === highest) row.classList.add("best");
    else if (grade.score === lowest) row.classList.add("worst");

    if (index === newIndex) {
      row.classList.add("just-added");
      setTimeout(() => row.classList.remove("just-added"), 1000);
    }

    tableBody.append(row);
  });

  emptyState.classList.toggle("hidden", grades.length > 0);
  renderStats();
};

// Add
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const subject = subjectInput.value.trim();
  const scoreText = scoreInput.value.trim();
  const score = Number(scoreText);

  const isValid = subject !== "" && scoreText !== "" && score >= 0 && score <= 100;
  errorMsg.classList.toggle("hidden", isValid);
  if (!isValid) return;

  grades.push({ subject, score });
  saveGrades();
  render(grades.length - 1);
  form.reset();
  subjectInput.focus();
});

// Delete one (one listener on the body handles every row)
tableBody.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete-btn");
  if (!deleteBtn) return;

  const indexToRemove = Number(deleteBtn.dataset.index);
  grades = grades.filter((grade, index) => index !== indexToRemove);
  saveGrades();
  render();
});

// Clear all
clearBtn.addEventListener("click", () => {
  grades = [];
  saveGrades();
  render();
});

// Calculate the overall result
calcBtn.addEventListener("click", () => {
  if (grades.length === 0) return;

  const average = getAverage();
  const passed = average >= 60;

  banner.textContent = `Overall: ${getLetter(average)} (${average.toFixed(1)}) – ${passed ? "Pass" : "Fail"}`;
  banner.className = `banner ${passed ? "pass" : "fail"}`;
});

// Load: saved grades first, otherwise the starting grades in grades.json
const loadGrades = async () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved !== null) {
    grades = JSON.parse(saved);
    render();
    return;
  }

  render(); // show the empty state while the file loads

  try {
    const res = await fetch("grades.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const startingGrades = await res.json();

    // Don't overwrite anything added while we were waiting
    if (localStorage.getItem(STORAGE_KEY) === null) {
      grades = startingGrades;
      saveGrades();
      render();
    }
  } catch (error) {
    console.warn("Could not load grades.json:", error.message);
  }
};

loadGrades();