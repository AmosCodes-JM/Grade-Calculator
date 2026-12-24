# Grade Calculator

An interactive grade calculator built with HTML, Tailwind CSS and vanilla JavaScript.

**Live demo:** https://grade-calculator-delta-woad.vercel.app/

## Why I built it

This is one of the small practice projects from Week 1 of my winter study plan for modern JavaScript and Tailwind CSS. The HTML and styling were given, so the goal was to write all of the JavaScript myself and practise working with the DOM and with data:

- reading form inputs, validating them and showing errors
- creating table rows and adding them to the page
- keeping the grades in an array of objects and rebuilding the table from that data
- using array methods like `reduce`, `filter` and `Math.max` to work out results
- adding and removing CSS classes to show state

Keeping the data separate from the page is the same pattern I'll use in the bigger CRUD app I'm working toward.

## Features

- Add a subject and a score from 0 to 100
- Validation that highlights bad input and shows an error message
- A table of grades with a colour-coded letter grade (A to F) for each subject
- Delete a single grade, or clear them all
- Live summary of the number of subjects, average, highest and lowest score
- An overall result banner showing the final letter and whether it's a pass or fail

## Built with

- HTML
- [Tailwind CSS](https://tailwindcss.com/) (via the Play CDN) plus a small custom stylesheet
- Vanilla JavaScript (no frameworks)
- Deployed on [Vercel](https://vercel.com/)

## Run it locally

1. Clone this repository.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.

No install or build step is needed.

## What's next

- Highlight the best and worst subjects in the table
- Save grades to `localStorage` so they survive a page refresh
- Load starting grades from a `grades.json` file with `fetch`
