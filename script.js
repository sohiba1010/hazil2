let timeLeft = 7; // 7 soniyadan ortga hisoblash
const countdownEl = document.getElementById("countdown");
const hackBox = document.getElementById("hackBox");
const prankBox = document.getElementById("prankBox");
const logsEl = document.getElementById("logs");
const bodyEl = document.getElementById("body");
const noBtn = document.getElementById("noBtn");

countdownEl.textContent = timeLeft;

const timerInterval = setInterval(() => {
    timeLeft--;

    if (timeLeft > 0) {
        countdownEl.textContent = timeLeft;

        if (timeLeft === 5) {
            logsEl.innerHTML += "<br>> Singiljonning rasmlari saralanmoqda... 84%";
        } else if (timeLeft === 2) {
            logsEl.innerHTML += "<br>> Yuborishga tayyorlanmoqda... 99%";
        }
    } else {
        clearInterval(timerInterval);
        countdownEl.textContent = "0";
        showPrankScreen();
    }
}, 1000);

function showPrankScreen() {
    hackBox.style.display = "none";
    prankBox.style.display = "block";
    bodyEl.classList.remove("danger-bg");
    bodyEl.classList.add("prank-active");
}

function moveButton() {
    const padding = 20;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

function accepted() {
    prankBox.innerHTML = `
        <h2>Zo‘r bo‘ldi, singiljon! 🎉👗</h2>
        <p style="margin-top: 12px;">
            Sirlaring xavfsiz! Endi chiroyli ko‘ylakni kutib qolaman! 😉✨
        </p>
    `;
}