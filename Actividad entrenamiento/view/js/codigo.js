const codeElement = document.getElementById("verificationCode");
const timerElement = document.getElementById("timer");

let timeLeft = 20;
let countdown;

function generateCode() {
  let code = Math.floor(100000 + Math.random() * 900000);
  codeElement.textContent = code;

  
  localStorage.setItem("codigoVerificacion", code);
}

function startTimer() {
  timeLeft = 20;
  timerElement.textContent = timeLeft;

  clearInterval(countdown); 
  countdown = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;

    if (timeLeft <= 0) {
      generateCode(); 
      startTimer();   
    }
  }, 1000);
}


document.addEventListener("DOMContentLoaded", () => {
  generateCode();
  startTimer();
});
