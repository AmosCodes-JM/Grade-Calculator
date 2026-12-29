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

// The data. The page is always drawn from this array.
let grades = [];

const getLetter = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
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
  const total = scores.reduce((sum, score) => sum + score, 0);

  averageEl.textContent = (total / scores.length).toFixed(1);
  highestEl.textContent = Math.max(...scores);
  lowestEl.textContent = Math.min(...scores);
};

const render = () => {
  tableBody.innerHTML = ""; // start fresh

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
  render();
  form.reset();
  subjectInput.focus();
});

// Delete one (one listener on the body handles every row)
tableBody.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete-btn");
  if (!deleteBtn) return;

  const indexToRemove = Number(deleteBtn.dataset.index);
  grades = grades.filter((grade, index) => index !== indexToRemove);
  render();
});

// Clear all
clearBtn.addEventListener("click", () => {
  grades = [];
  render();
});

render(); // draw the empty state on load