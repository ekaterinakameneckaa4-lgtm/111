let score = Number(localStorage.getItem("score")) || 0;
let timeLeft = 20;
let timerInterval;

// Показываем очки
function showScore() {
let el = document.getElementById("score");
if (el) el.innerHTML = "Очки: " + score;
}

// Добавляем очко
function addPoint() {
score++;
localStorage.setItem("score", score);
showScore();
}

// Таймер
function startTimer(callback) {
clearInterval(timerInterval);
timeLeft = 20;

let t = document.getElementById("timer");
if (!t) return;

t.innerHTML = "Время: " + timeLeft;

timerInterval = setInterval(() => {
timeLeft--;
t.innerHTML = "Время: " + timeLeft;

if (timeLeft <= 0) {
clearInterval(timerInterval);
document.getElementById("result").innerHTML = "Время вышло!";
setTimeout(callback, 1500);
}
}, 1000);
}

// Успех
function success(callback) {
document.getElementById("result").innerHTML = "Молодец!";
addPoint();
clearInterval(timerInterval);
setTimeout(callback, 1500);
}

// Ошибка
function fail() {
document.getElementById("result").innerHTML = "Попробуй ещё!";
}

