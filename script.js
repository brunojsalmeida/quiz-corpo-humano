const questions = [
  {
    image: "pernas.png",
    text: "É com essa parte do corpo que conseguimos ir pra lá e pra cá. Dá pra esticar, dobrar e até cruzar. Qual parte do corpo é essa?",
    options: ["Braço", "Perna", "Pescoço"],
    correct: "Perna"
  },
  {
    image: "cabeça.png",
    text: "Nessa parte do corpo é legal ver como somos diferentes. Nela, carregamos o nosso cabelo do jeitinho que ele é, nossos olhos de todas as cores, além da orelha e do nariz que é nosso. Qual parte do corpo é essa?",
    options: ["Joelho", "Mão", "Cabeça"],
    correct: "Cabeça"
  },
  {
    image: "cotovelo.png",
    text: "Essa é a parte do corpo que se dobra para dar um abraço apertado e é ela que liga nossa mão ao restinho do braço. Qual parte do corpo é essa?",
    options: ["Cabeça", "Cotovelo", "Pescoço"],
    correct: "Cotovelo"
  },
  {
    image: "mão.png",
    text: "Pode ficar aberta ou fechada, pode dar oi e tchau. Com ela podemos escrever, segurar um ombro e até fazer carinho no nosso pet. Qual parte do corpo é essa?",
    options: ["Pescoço", "Orelha", "Mão"],
    correct: "Mão"
  },
  {
    image: "ombro.png",
    text: "Essa é a parte que liga os braços ao tronco. Por causa dela podemos mexer os braços pra todo lado na hora de dançar e até carregar a mochila na hora de ir pra escola. Qual parte do corpo é",
    options: ["Cabeça", "Ombro", "Pescoço"],
    correct: "Ombro"
  }
];

let current = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startBtn = document.getElementById("start-btn");

const questionImage = document.getElementById("question-image");
const questionText = document.getElementById("question-text");
const answersList = document.getElementById("answers");

const modal = document.getElementById("feedback-modal");
const feedbackText = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

startBtn.onclick = () => {
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  loadQuestion();
};

function loadQuestion() {
  const q = questions[current];
  questionImage.src = q.image;
  questionText.textContent = q.text;
  answersList.innerHTML = "";

  q.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.onclick = () => checkAnswer(option);
    answersList.appendChild(li);
  });
}

function checkAnswer(answer) {
  modal.classList.remove("hidden");

  if (answer === questions[current].correct) {
    feedbackText.textContent = "Resposta correta! Parabéns pelo empenho!";
  } else {
    feedbackText.textContent = "Hmm, não é bem isso! Que tal revisar e tentar novamente?";
  }
}

nextBtn.onclick = () => {
  modal.classList.add("hidden");
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    quizScreen.innerHTML = "<h2>Parabéns! Você concluiu o quiz 🎉</h2>";
  }
};
