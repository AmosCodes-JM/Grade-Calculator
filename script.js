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
const addGrade = (subject, score, letter) => {
    const row = document.createElement("tr");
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
const gradeLetter = tableBody.querySelector(".letter");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = {
        subject: subjectInput.value.trim(),
        score: scoreInput.value.trim()
    }

    const userSubject = formData.subject;
    const userScore = Number(formData.score);

    // Adding functionaility for checking scores 
   const getLetter = (score) => {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        if (score < 60) return "F";
   }
   const  letter = getLetter(userScore);

    // Input validation 
    if (
        userSubject !== "" &&
        formData.score !== "" &&
        userScore >= 0 &&
        userScore <= 100
    ) {
    // Hide Error Message 
        formErrorMsg.classList.add("hidden");
        addGrade(userSubject, userScore, letter);
        form.reset();
    } else {
        // Display Error Message
        formErrorMsg.classList.remove("hidden");
    }

})

// Object for storing creating new table row 

// 
/* -----------Form Controls----------- */


/* -----------Summary Controls----------- */


/* -----------Result Controls----------- */

