// Quiz Data - 15 Premium Questions
const quizData = [
    {
        question: "Which programming language is known as the 'language of the web'?",
        options: ["Python", "C++", "JavaScript", "Java"],
        correct: 2
    },
    {
        question: "What does CSS stand for in web development?",
        options: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Control Sheet Styles"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to link an external CSS file?",
        options: ["<script>", "<style>", "<link>", "<href>"],
        correct: 2
    },
    {
        question: "What is the capital city of France?",
        options: ["London", "Berlin", "Madrid", "Paris"],
        correct: 3
    },
    {
        question: "Which planet is known as the 'Red Planet'?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "Who painted the 'Mona Lisa'?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        correct: 2
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Gd", "Ag", "Au", "Fe"],
        correct: 2
    },
    {
        question: "Which company developed the iPhone?",
        options: ["Samsung", "Google", "Microsoft", "Apple"],
        correct: 3
    },
    {
        question: "What is the square root of 144?",
        options: ["10", "12", "14", "16"],
        correct: 1
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "Which continent is home to the Sahara Desert?",
        options: ["Asia", "Africa", "South America", "Australia"],
        correct: 1
    },
    {
        question: "In JavaScript, which symbol is used for comments?",
        options: ["//", "/* */", "Both of these", "#"],
        correct: 2
    },
    {
        question: "Which year did World War II end?",
        options: ["1918", "1939", "1945", "1950"],
        correct: 2
    }
];

// App State
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let isAnswered = false;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCountText = document.getElementById('question-count');
const progressBar = document.getElementById('progress-bar');
const timerText = document.getElementById('timer');
const finalScoreText = document.getElementById('final-score');
const totalQuestionsText = document.getElementById('total-questions');
const resultMessage = document.getElementById('result-message');

// Initialize
function init() {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', loadNextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
}

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    isAnswered = false;
    nextBtn.classList.add('hidden');
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Update Header
    questionCountText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    progressBar.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
    
    // Update Question
    questionText.textContent = currentQuestion.question;
    
    // Reset and Load Options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `
            <span>${option}</span>
            <i class="far fa-circle"></i>
        `;
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timerText.textContent = timeLeft;
    
    timer = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;
        if (timeLeft <= 5) {
            timerText.style.color = 'var(--error)';
        } else {
            timerText.style.color = 'var(--accent)';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            showCorrectAnswer();
        }
    }, 1000);
}

function selectOption(index, button) {
    if (isAnswered) return;
    
    isAnswered = true;
    clearInterval(timer);
    
    const correctIndex = quizData[currentQuestionIndex].correct;
    
    if (index === correctIndex) {
        score++;
        button.classList.add('correct');
        button.querySelector('i').className = 'fas fa-check-circle';
    } else {
        button.classList.add('wrong');
        button.querySelector('i').className = 'fas fa-times-circle';
        // Show correct one
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        if (buttons[correctIndex]) {
            buttons[correctIndex].classList.add('correct');
            buttons[correctIndex].querySelector('i').className = 'fas fa-check-circle';
        }
    }
    
    nextBtn.classList.remove('hidden');
}

function showCorrectAnswer() {
    isAnswered = true;
    const correctIndex = quizData[currentQuestionIndex].correct;
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    if (buttons[correctIndex]) {
        buttons[correctIndex].classList.add('correct');
        buttons[correctIndex].querySelector('i').className = 'fas fa-check-circle';
    }
    nextBtn.classList.remove('hidden');
}

function loadNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    finalScoreText.textContent = score;
    totalQuestionsText.textContent = quizData.length;
    
    if (score === quizData.length) {
        resultMessage.textContent = "Perfect! You're a QuizMaster!";
    } else if (score >= quizData.length / 2) {
        resultMessage.textContent = "Well done! You have a solid knowledge.";
    } else {
        resultMessage.textContent = "Keep practicing! You can do better.";
    }
}

function restartQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

init();
