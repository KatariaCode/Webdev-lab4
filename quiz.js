const quizQuestions = [
  {
    type: "mcq",
    question: "Which HTML tag is used to insert an image in a web page?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: "<img>",
    hint: "It is a short tag and it uses the src attribute.",
    time: 20
  },
  {
    type: "mcq",
    question: "Which symbol is used to select a class in CSS?",
    options: ["#", "*", ".", "&"],
    answer: ".",
    hint: "The # symbol is for IDs, so the class selector uses a different symbol.",
    time: 20
  },
  {
    type: "mcq",
    question: "Which Git command uploads your local commits to a remote repository?",
    options: ["git pull", "git clone", "git init", "git push"],
    answer: "git push",
    hint: "You use this command after git commit to send your code to GitHub.",
    time: 20
  },
  {
    type: "text",
    question: "What is the capital of France?",
    answer: "paris",
    hint: "It is famous for the Eiffel Tower.",
    time: 30
  },
  {
    type: "text",
    question: "Which planet is known as the Red Planet?",
    answer: "mars",
    hint: "It is named after the Roman god of war.",
    time: 30
  },
  {
    type: "text",
    question: "What is 5 + 7?",
    answer: "12",
    hint: "It is the number of months in a year.",
    time: 30
  },
  {
    type: "text",
    question: "Who is the President of Russia? (Type only the surname)",
    answer: "putin",
    hint: "His first name is Vladimir.",
    time: 30
  },
  {
    type: "text",
    question: "Which language is used for web development?",
    answer: "javascript",
    hint: "This quiz is also written in it.",
    time: 30
  }
];

const OPTION_LABELS = ["a", "b", "c", "d"];
const HIGH_SCORE_KEY = "promptQuizzerHighScore";

function normalize(text) {
  return text.toLowerCase().trim();
}

function getHighScore() {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch (error) {
    return 0;
  }
}

function saveHighScore(score) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch (error) {
    return;
  }
}

function buildPrompt(index, item) {
  const heading =
    "⏱ TIME LIMIT: " + item.time + " SECONDS\n" +
    "------------------------------\n" +
    "Question " + (index + 1) + " of " + quizQuestions.length +
    " [" + (item.type === "mcq" ? "MCQ" : "One Word Answer") + "]\n\n" +
    item.question + "\n\n";

  if (item.type === "mcq") {
    const optionLines = item.options
      .map(function (option, j) {
        return OPTION_LABELS[j].toUpperCase() + ") " + option;
      })
      .join("\n");

    return heading + optionLines + "\n\nType A, B, C or D:";
  }

  return heading + "Type your one word answer:";
}

function resolveAnswer(input, item) {
  const cleaned = normalize(input);

  if (item.type === "text") {
    return cleaned;
  }

  const letterIndex = OPTION_LABELS.indexOf(cleaned);

  if (letterIndex !== -1 && letterIndex < item.options.length) {
    return normalize(item.options[letterIndex]);
  }

  const matched = item.options.find(function (option) {
    return normalize(option) === cleaned;
  });

  return matched === undefined ? null : normalize(matched);
}

function getScoreMessage(score) {
  const total = quizQuestions.length;
  const percentage = (score / total) * 100;

  if (score === total) {
    return "Perfect score! Excellent work!";
  } else if (percentage >= 70) {
    return "Great job! You know your stuff.";
  } else if (percentage >= 40) {
    return "Good effort! A little more practice will help.";
  }
  return "Keep practicing, you will do better next time!";
}

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const item = quizQuestions[i];

    const startTime = Date.now();
    const userAnswer = prompt(buildPrompt(i, item));
    const timeTaken = (Date.now() - startTime) / 1000;

    if (userAnswer === null) {
      alert("Question skipped.\nThe correct answer is: " + item.answer);
      continue;
    }

    if (timeTaken > item.time) {
      alert(
        "Time up! You took " + timeTaken.toFixed(1) + " seconds.\n" +
        "The correct answer is: " + item.answer
      );
      continue;
    }

    const chosenAnswer = resolveAnswer(userAnswer, item);

    if (chosenAnswer !== null && chosenAnswer === normalize(item.answer)) {
      score++;
      alert("Correct! (answered in " + timeTaken.toFixed(1) + " seconds)");
    } else {
      alert(
        "Wrong!\nHint: " + item.hint + "\n" +
        "The correct answer is: " + item.answer
      );
    }
  }

  const previousHighScore = getHighScore();
  let highScoreMessage = "High score: " + previousHighScore + " out of " + quizQuestions.length;

  if (score > previousHighScore) {
    saveHighScore(score);
    highScoreMessage = "New high score! " + score + " out of " + quizQuestions.length;
  }

  alert(
    "Quiz Over!\n" +
    "Your final score is " + score + " out of " + quizQuestions.length + ".\n" +
    getScoreMessage(score) + "\n\n" +
    highScoreMessage
  );
}

function startQuiz() {
  let playAgain = true;

  while (playAgain) {
    runQuiz();
    playAgain = confirm("Do you want to play again?");
  }

  alert("Thanks for playing Prompt Quizzer!");
}

startQuiz();