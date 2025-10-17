const questions = [
  {
    question: "Qual é a linguagem mais utilizada para desenvolvimento web front-end?",
    answers: [
      { id: 1, text: "Java", correct: false },
      { id: 2, text: "Python", correct: false },
      { id: 3, text: "JavaScript", correct: true },
      { id: 4, text: "C++", correct: false },
    ],
  },
  {
    question: "Qual é a linguagem conhecida no desenvolvimento android?",
    answers: [
      { id: 1, text: "Kotlin", correct: true },
      { id: 2, text: "Swift", correct: false },
      { id: 3, text: "Ruby", correct: false },
      { id: 4, text: "PHP", correct: false },
    ],
  },
  {
    question: "O que significa a sigla HTML?",
    answers: [
      { id: 1, text: "Hyper Text Markup Language", correct: true },
      { id: 2, text: "High Transfer Machine Language", correct: false },
      { id: 3, text: "Hyperlink Text Management Logic", correct: false },
      { id: 4, text: "Home Tool Markup Language", correct: false },
    ],
  },
  {
    question: "Qual linguagem é utilizada para estilizar páginas web?",
    answers: [
      { id: 1, text: "JavaScript", correct: false },
      { id: 2, text: "HTML", correct: false },
      { id: 3, text: "CSS", correct: true },
      { id: 4, text: "C#", correct: false },
    ],
  },
  {
    question: "Qual dessas tecnologias é um framework JavaScript?",
    answers: [
      { id: 1, text: "React", correct: true },
      { id: 2, text: "Django", correct: false },
      { id: 3, text: "Laravel", correct: false },
      { id: 4, text: "Spring", correct: false },
    ],
  },
  {
    question: "Qual dessas linguagens é mais utilizada em análise de dados?",
    answers: [
      { id: 1, text: "Python", correct: true },
      { id: 2, text: "C#", correct: false },
      { id: 3, text: "JavaScript", correct: false },
      { id: 4, text: "Go", correct: false },
    ],
  },
  {
    question: "O que é um 'bug' em programação?",
    answers: [
      { id: 1, text: "Um erro no código", correct: true },
      { id: 2, text: "Uma atualização de software", correct: false },
      { id: 3, text: "Um tipo de algoritmo", correct: false },
      { id: 4, text: "Um banco de dados", correct: false },
    ],
  },
    {
    question: "Qual é o principal objetivo do CSS em uma página web?",
    answers: [
      { id: 1, text: "Adicionar interatividade", correct: false },
      { id: 2, text: "Definir o estilo e layout", correct: true },
      { id: 3, text: "Criar estrutura de conteúdo", correct: false },
      { id: 4, text: "Gerenciar o banco de dados", correct: false },
    ],
  },
  {
    question: "O que significa a sigla API?",
    answers: [
      { id: 1, text: "Application Programming Interface", correct: true },
      { id: 2, text: "Advanced Program Integration", correct: false },
      { id: 3, text: "Applied Programming Interaction", correct: false },
      { id: 4, text: "Automated Process Input", correct: false },
    ],
  },
  {
    question: "Qual linguagem é usada principalmente para bancos de dados relacionais?",
    answers: [
      { id: 1, text: "SQL", correct: true },
      { id: 2, text: "Python", correct: false },
      { id: 3, text: "C#", correct: false },
      { id: 4, text: "PHP", correct: false },
    ],
  },
  {
    question: "Qual empresa criou o sistema operacional Android?",
    answers: [
      { id: 1, text: "Apple", correct: false },
      { id: 2, text: "Google", correct: true },
      { id: 3, text: "Microsoft", correct: false },
      { id: 4, text: "Samsung", correct: false },
    ],
  },
  {
    question: "Em JavaScript, qual palavra-chave é usada para declarar uma variável?",
    answers: [
      { id: 1, text: "var", correct: false },
      { id: 2, text: "let", correct: false },
      { id: 3, text: "const", correct: false },
      { id: 4, text: "todas estão corretas", correct: true },
    ],
  },
  {
    question: "Qual protocolo é usado para transferir páginas web pela internet?",
    answers: [
      { id: 1, text: "FTP", correct: false },
      { id: 2, text: "HTTP", correct: true },
      { id: 3, text: "SMTP", correct: false },
      { id: 4, text: "POP3", correct: false },
    ],
  },
  {
    question: "Qual tag HTML é usada para inserir uma imagem?",
    answers: [
      { id: 1, text: "<img>", correct: true },
      { id: 2, text: "<image>", correct: false },
      { id: 3, text: "<src>", correct: false },
      { id: 4, text: "<pic>", correct: false },
    ],
  },
    {
  question: "Qual destas linguagens é amplamente usada no desenvolvimento de inteligência artificial?",
  answers: [
    { id: 1, text: "Python", correct: true },
    { id: 2, text: "HTML", correct: false },
    { id: 3, text: "CSS", correct: false },
    { id: 4, text: "SQL", correct: false },
  ],
},

];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const confirmButton = document.getElementById("confirm-btn");
const resultsBlock = document.getElementById("results");
const scoreText = document.getElementById("score-text");
const performanceText = document.getElementById("performance-text");
const resultCanvas = document.getElementById("resultChart");
const historyList = document.getElementById("history-list");

const loginBlock = document.getElementById("login");
const quizBlock = document.getElementById("quiz-block");
const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerId = null;
let questionAnswered = false;
let currentUserName = "";
let pieChartInstance = null;

//Funções de embaralhamento, Coloquei um embaralhamento basico pra toda vez que iniciar o quiz, só duas linhas msm, peguei de um site de dev.
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

//Login e início 
startBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();
  if (!name) {
    alert("Por favor, digite seu nome para iniciar.");
    return;
  }
  currentUserName = name;
  loginBlock.classList.add("hidden");
  StartQuiz();
});

restartBtn.addEventListener("click", () => {
  StartQuiz();
});

function StartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswerId = null;
  questionAnswered = false;
  destroyChartIfExists();
  resultsBlock.classList.add("hidden");
  quizBlock.classList.remove("hidden");
  nextButton.style.display = "none";
  confirmButton.style.display = "none";
  nextButton.innerHTML = "Próxima";

  // Embaralhar perguntas e respostas mesma lógica do embaralhamento anterior
  shuffleArray(questions);
  questions.forEach(q => shuffleArray(q.answers));

  showQuestion();
}

function resetState() {
  nextButton.style.display = "none";
  confirmButton.style.display = "none";
  selectedAnswerId = null;
  questionAnswered = false;
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.innerText = ans.text;
    btn.dataset.id = ans.id;
    btn.classList.add("btn");
    btn.addEventListener("click", onSelectClick);
    answerButtons.appendChild(btn);
  });
}
// array é dificil viu
function onSelectClick(e) {
  if (questionAnswered) return;
  const btn = e.currentTarget;
  Array.from(answerButtons.children).forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedAnswerId = Number(btn.dataset.id);
  confirmButton.style.display = "inline-block";
}

confirmButton.addEventListener("click", () => {
  if (selectedAnswerId === null) {
    alert("Selecione uma opção antes de confirmar.");
    return;
  }

  const answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.find(a => a.correct);
  const allBtns = Array.from(answerButtons.children);
  if (questionAnswered) return;

  const selectedBtn = allBtns.find(b => Number(b.dataset.id) === selectedAnswerId);
  const isCorrect = selectedAnswerId === Number(correctAnswer.id);

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorret");
    const correctBtn = allBtns.find(b => Number(b.dataset.id) === Number(correctAnswer.id));
    if (correctBtn) correctBtn.classList.add("correct");
  }

  questionAnswered = true;
  allBtns.forEach(b => (b.disabled = true));
  confirmButton.style.display = "none";
  nextButton.style.display = "inline-block";
});

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  questionElement.innerHTML = `Você acertou ${score} de ${total}!`;
  scoreText.textContent = `${currentUserName}, seu aproveitamento: ${percent}%`;

  let perf = "";
  if (percent >= 80) perf = "Excelente, parabéns !";
  else if (percent >= 50) perf = "Bom, mas dá pra melhorar.";
  else perf = "Precisa melhorar, estude mais e tente novamente não desanima.";
  performanceText.textContent = perf;

  quizBlock.classList.add("hidden");
  resultsBlock.classList.remove("hidden");
  renderPieChart(score, total - score);
  saveToHistory(currentUserName, percent);
  loadHistory();
}

function renderPieChart(correct, incorrect) {
  destroyChartIfExists();
  pieChartInstance = new Chart(resultCanvas, {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [correct, incorrect],
        backgroundColor: ["#9aeabc", "#ff9393"],
        borderColor: "#ffffff",
        borderWidth: 2,
      }],
    },
    options: { responsive: true, plugins: { legend: { position: "bottom" } } },
  });
}

function destroyChartIfExists() {
  if (pieChartInstance) {
    pieChartInstance.destroy();
    pieChartInstance = null;
  }
}

// Histórico 
function saveToHistory(name, percent) {
  const entry = { name, percent, date: new Date().toLocaleString() };
  let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  history.unshift(entry);
  history = history.slice(0, 5); // apenas os 5 mais recentes
  localStorage.setItem("quizHistory", JSON.stringify(history));
}

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  historyList.innerHTML = "";

  history.forEach(h => {
    const card = document.createElement("div");
    card.classList.add("history-card");

    // Define classe de desempenho
    let levelClass = "fraco";
    if (h.percent >= 80) levelClass = "excelente";
    else if (h.percent >= 50) levelClass = "mediano";

    card.innerHTML = `
      <div class="history-info">
        <span class="history-name">${h.name}</span>
        <span class="history-date">${h.date}</span>
      </div>
      <div class="history-score ${levelClass}">${h.percent}%</div>
    `;

    historyList.appendChild(card);
  });
}
// Esse console.log é só para testar se o login tá sendo escondido corretamente, se não estiver, avisa, que a gente ta lascado.
console.log("Teste hidden:", loginBlock);
