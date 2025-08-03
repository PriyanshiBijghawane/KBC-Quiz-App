const questions = [
  {
    question: "Which vitamin is produced when the human skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
    correctAnswer: "Vitamin D"
  },
  {
    question: "Which Indian classical dance form originated from Kerala?",
    options: ["Kathak", "Bharatanatyam", "Odissi", "Kathakali"],
    correctAnswer: "Kathakali"
  },
  {
    question: "What does HTTP stand for?",
    options: [
      "Hyper Text Transmission Protocol",
      "High Text Transfer Protocol",
      "Hyper Text Transfer Protocol",
      "Hyperlink Transfer Protocol"
    ],
    correctAnswer: "Hyper Text Transfer Protocol"
  },
  {
    question: "Which is the longest river in India?",
    options: ["Yamuna", "Ganga", "Brahmaputra", "Godavari"],
    correctAnswer: "Ganga"
  },
  {
    question: "Which actor played Iron Man in the Marvel Cinematic Universe?",
    options: ["Chris Evans", "Robert Downey Jr.", "Tom Holland", "Mark Ruffalo"],
    correctAnswer: "Robert Downey Jr."
  },
  {
    question: "Which Indian state has the highest literacy rate?",
    options: ["Kerala", "Tamil Nadu", "Maharashtra", "Karnataka"],
    correctAnswer: "Kerala"
  },
  {
    question: "Who discovered gravity when he saw a falling apple?",
    options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Stephen Hawking"],
    correctAnswer: "Isaac Newton"
  },
  {
    question: "Which is the national bird of India?",
    options: ["Swan", "Parrot", "Peacock", "Eagle"],
    correctAnswer: "Peacock"
  },
  {
    question: "Who is known as the 'Missile Man of India'?",
    options: ["Dr. A.P.J. Abdul Kalam", "Homi Bhabha", "C.V. Raman", "Satyendra Nath Bose"],
    correctAnswer: "Dr. A.P.J. Abdul Kalam"
  },
  {
    question: "Which country hosted the 2020 Summer Olympics?",
    options: ["China", "Japan", "France", "Brazil"],
    correctAnswer: "Japan"
  }
];

const prizeLadder = [
  "₹1,000", "₹2,000", "₹5,000", "₹10,000", "₹20,000",
  "₹40,000", "₹80,000", "₹1,60,000", "₹3,20,000", "₹7 Crore"
];

let currentQuestionIndex = 0;
let timer;
let timeLeft = 30;
let gameOver = false;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const timerDisplay = document.getElementById("timer");
const ladderList = document.getElementById("ladder-list");

function setupLadder() {
  ladderList.innerHTML = "";
  prizeLadder.slice().reverse().forEach((amount, i) => {
    const li = document.createElement("li");
    li.textContent = amount;
    li.id = `ladder-${prizeLadder.length - 1 - i}`;
    ladderList.appendChild(li);
  });
}

function updateLadder() {
  const allSteps = ladderList.querySelectorAll("li");
  allSteps.forEach((li, idx) => {
    li.classList.remove("active");
    if (idx === prizeLadder.length - 1 - currentQuestionIndex) {
      li.classList.add("active");
    }
  });
}

function showQuestion() {
  const current = questions[currentQuestionIndex];
  questionText.textContent = current.question;
  optionsContainer.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, current.correctAnswer);
    optionsContainer.appendChild(btn);
  });

  nextBtn.style.display = "none";
  restartBtn.style.display = "none";

  updateLadder();
  startTimer();
}

function startTimer() {
  timeLeft = 30;
  timerDisplay.textContent = `Time Left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame("⏱ Time's up! You lose.");
    }
  }, 1000);
}

function checkAnswer(button, correctAnswer) {
  clearInterval(timer);

  const allButtons = optionsContainer.querySelectorAll("button");
  allButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    } else if (btn === button && btn.textContent !== correctAnswer) {
      btn.classList.add("wrong");
    }
  });

  if (button.textContent === correctAnswer) {
    nextBtn.style.display = "inline-block";
  } else {
    const prize = currentQuestionIndex > 0 ? prizeLadder[currentQuestionIndex - 1] : "₹0";
    endGame(`❌ Wrong Answer! You won ${prize}`);
  }
}

function endGame(message) {
  gameOver = true;
  questionText.textContent = message;
  optionsContainer.innerHTML = "";
  timerDisplay.textContent = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
  if (!gameOver) {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      endGame(`🎉 Congratulations! You won ${prizeLadder[currentQuestionIndex - 1]}`);
    }
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  gameOver = false;
  setupLadder();
  showQuestion();
});

setupLadder();
showQuestion();
