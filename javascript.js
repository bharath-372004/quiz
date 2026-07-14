// Questions
const quiz = [
  {
    question: "AI stands for?",
    options: [
      "Artificial Intelligence",
      "Automatic Internet",
      "Artificial Interface",
      "Advanced Internet"
    ],
    answer: 0
  },
  {
    question: "Which language is mostly used for AI?",
    options: [
      "Python",
      "HTML",
      "CSS",
      "MS Word"
    ],
    answer: 0
  },
  {
    question: "Who is known as the Father of AI?",
    options: [
      "Bill Gates",
      "John McCarthy",
      "Steve Jobs",
      "Elon Musk"
    ],
    answer: 1
  }
];

// Variables
let currentQuestion = 0;
let score = 0;

// Show first question
showQuestion();

function showQuestion() {
  document.getElementById("result").innerHTML = "";

  let q = quiz[currentQuestion];

  document.getElementById("question").innerHTML = q.question;

  let output = "";

  for (let i = 0; i < q.options.length; i++) {
    output += `
      <label>
        <input type="radio" name="answer" value="${i}">
        ${q.options[i]}
      </label><br><br>
    `;
  }

  document.getElementById("answers").innerHTML = output;
}

function nextQuestion() {

  let selected = document.querySelector('input[name="answer"]:checked');

  if (selected == null) {
    alert("Please select an answer.");
    return;
  }

  if (parseInt(selected.value) === quiz[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quiz.length) {
    showQuestion();
  } else {
    document.getElementById("question").innerHTML = "Quiz Completed!";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("result").innerHTML =
      "<h2>Your Score: " + score + " / " + quiz.length + "</h2>";
  }
}