// Reading Input form user 
const form = document.querySelector("#grade-form");
const subjectInput = form.querySelector("#subject-input");
const scoreInput = form.querySelector("#score-input");
const formErrorMsg = form.querySelector("#error-message");
const table = document.querySelector("table");
const tableBody = table.querySelector("#grades-body");
const defaultRow = table.querySelector("#default");



/* -----------Table Controls----------- */
// Delete default Row
defaultRow.remove()
// New Row Element Function

// Storing form data using an array of objects
const grades = []; // Array should Start Empty
const getLetter = (score) => {
    // Adding functionaility for checking scores 
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    if (score < 60) return "F";
    // Variable for storing checked grade letters 
    const letter = getLetter(userScore);

    // Form Input validation 
    if (
        userSubject !== "" &&
        formData.score !== "" &&
        userScore >= 0 &&
        userScore <= 100
    ) {
    // Hide Error Message on vaild input entry
        formErrorMsg.classList.add("hidden");
        addGrade(userSubject, userScore, letter);
        form.reset();
    } else {
        // Display Error Message on invalid input entry
        formErrorMsg.classList.remove("hidden");
    }

}

const renderGrades = () => {
    // Clearing the entire table body
    row.innerHTML = "";

    const row = document.createElement("tr");
    row.className = "grade-row border-t border-slate-100";
    const spanTag = tableBody.querySelector("span");
    const letter = spanTag.classList.add(`letter-${getLetter()}`)
    // Need to figure out how to manipulate the letter grade here 
    grades.forEach((grade) => {
        const rowData = document.createElement("td");
        rowData.textContent = `${grade.subject}`
        row.prepend(rowData);
    });
}

const addGrade = (subject, score, letter) => {
    row.className = "grade-row border-t border-slate-100";
    row.innerHTML =
    `
        <td class="px-4 py-3">${subject}</td>
        <td class="px-4 py-3">${score}</td>
        <td class="px-4 py-3"><span class="letter">${letter}</span></td>
        <td class="px-4 py-3 text-right">
            <button class="delete-btn text-red-500 hover:underline">Delete</button>
        </td>
    `;
    tableBody.prepend(row);
}




renderGrades();
// Event for Adding Rows to the table
const gradeLetter = tableBody.querySelector(".letter");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get input data from the page Form 
    const formData = {
        subject: subjectInput.value.trim(),
        score: scoreInput.value.trim()
    }
    // Store Input data in Variables for data access
    const userSubject = formData.subject;
    const userScore = Number(formData.score);


})

// Event for removing rows from table 
tableBody.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest("button");
    if (!deleteBtn) return;
    const targetRow = tableBody.querySelector("tr");
    targetRow.remove();
    console.log("delete button clicked")
})

// Object for storing creating new table row 

// 
/* -----------Form Controls----------- */


/* -----------Summary Controls----------- */


/* -----------Result Controls----------- */

