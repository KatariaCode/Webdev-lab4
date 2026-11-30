# Webdev-lab4
A JavaScript quiz game that runs entirely in the browser console. No HTML or DOM manipulation is used.

## Features

- Questions stored in a `quizQuestions` array of objects
- 8 questions: 3 multiple-choice (A, B, C, D) and 5 one-word answer questions
- `runQuiz()` function contains the quiz logic
- `for` loop goes through every question
- `prompt()` takes the answer, `alert()` gives instant feedback
- Answers are compared using `toLowerCase()` and `trim()`
- Timer for each question (20 seconds for MCQs, 30 seconds for one-word answers)
- Hints are shown for wrong answers
- Score tracking with a final score out of the total questions
- Score-based result messages
- High score saved in the browser using `localStorage`
- Restart option after every game
- Cancel button handled safely

## How to Run

1. Open Chrome and press `F12` to open the **Console** tab.
2. Copy the full code from `quiz.js` and paste it into the console.
3. If Chrome blocks pasting, type `allow pasting` and press `Enter`, then paste again.
4. Press `Enter` and answer the prompts.

## Files

- `quiz.js` - the quiz game code
- `README.md` - project description

## Author

Naman Kataria
