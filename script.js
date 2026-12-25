// Reading Input form user 
const form = document.querySelector("#grade-form");
const subjectInput = form.querySelector("#subject-input");
const scoreInput = form.querySelector("#score-input");
const formData = {
    subject: subjectInput.value.trim(),
    score: scoreInput.value.trim()
}


form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Button CLicked! (formSubmission)");
})

