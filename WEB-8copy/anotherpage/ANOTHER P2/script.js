const totalQuestions = 20;
let questions = []; // this will be loaded from a JSON or JS file
let selectedQuestions = [];
let timerInterval;

function startTest() {
  fetch("questions.json") // or replace with inline `questions = [...]`
    .then((res) => res.json())
    .then((data) => {
      questions = data;
      selectedQuestions = shuffle(questions).slice(0, totalQuestions);
      displayQuestions();
      startTimer(20 * 60); // 20 minutes
    });

  document.querySelector("button").style.display = "none";
  document.getElementById("quiz-container").style.display = "block";
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function displayQuestions() {
  const form = document.getElementById("quiz-form");
  form.innerHTML = "";

  selectedQuestions.forEach((q, index) => {
    const questionHTML = `
      <div>
        <p><strong>${index + 1}. ${q.question}</strong></p>
        ${q.options
          .map(
            (opt, i) =>
              `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`
          )
          .join("")}
      </div><hr>
    `;
    form.innerHTML += questionHTML;
  });
}

function startTimer(duration) {
  const display = document.getElementById("timer");
  let time = duration;

  timerInterval = setInterval(() => {
    const minutes = String(Math.floor(time / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");
    display.textContent = `Time Left: ${minutes}:${seconds}`;

    if (--time < 0) {
      clearInterval(timerInterval);
      submitTest();
    }
  }, 1000);
}

function submitTest() {
  clearInterval(timerInterval);
  const form = document.getElementById("quiz-form");
  let score = 0;

  selectedQuestions.forEach((q, index) => {
    const selected = form.querySelector(`input[name="q${index}"]:checked`);
    if (selected && selected.value.trim() === String(q.answer).trim()) {
      score++;
    }
  });

  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById(
    "result"
  ).innerHTML = `<h2>Ugize ${score}/ ${totalQuestions}</h2>`;
}
async function pay() {
  const phoneNumber = document.getElementById("phone").value;
  const amount = 500; // price of exam
  const res = await fetch("http://localhost:5000/pay", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phoneNumber, amount }),
  });
  const data = await res.json();
  if (data.success) {
    alert("Payment requested. Reference ID: " + data.referenceId);
    // Optionally poll /status/:referenceId until payment is confirmed
  } else {
    alert("Payment failed: " + data.error);
  }
}
