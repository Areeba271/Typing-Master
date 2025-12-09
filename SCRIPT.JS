const quoteSection = document.getElementById("quote"),
  userInput = document.getElementById("quote-input");
let quotes = "";
let time = 60;
let timer = "";
let mistakes = 0;

function renderNewQuote() {
  let randIndex = Math.floor(Math.random() * paragraphs.length);
  quoteSection.innerHTML = ""; // Clear previous quote
  paragraphs[randIndex].split("").forEach((span) => {
    let pTag = `<span class="quote-chars">${span}</span>`;
    quoteSection.innerHTML += pTag;
  });
}

window.onload = () => {
  userInput.value = "";
  document.getElementById("startbtn").style.display = "block";
  document.getElementById("stopbtn").style.display = "none";
  userInput.disabled = true;
  renderNewQuote();
};

// Fixed function name - was "StartGame" but you call "startGame()"
function startGame() {
  mistakes = 0;
  timer = "";
  userInput.disabled = false;
  document.getElementById("mistakes").innerText = mistakes;
  timeReduce();
  document.getElementById("startbtn").style.display = "none";
  document.getElementById("stopbtn").style.display = "block";
  userInput.focus();
}

userInput.addEventListener("input", () => {
  let quoteChars = document.querySelectorAll(".quote-chars");
  quoteChars = Array.from(quoteChars);
  let userInputChars = userInput.value.split("");

  quoteChars.forEach((char, index) => {
    if (char.innerText == userInputChars[index]) {
      char.classList.add("pass");
      char.classList.remove("fail");
    } else if (userInputChars[index] == null) {
      if (char.classList.contains("pass")) {
        char.classList.remove("pass");
      } else {
        char.classList.remove("fail");
      }
    } else {
      if (!char.classList.contains("fail")) {
        mistakes += 1;
        char.classList.add("fail");
      }
      document.getElementById("mistakes").innerText = mistakes;
    }
  });

  let check = quoteChars.every((element) => {
    return element.classList.contains("pass");
  });

  if (check) {
    displayResults();
  }
});

function displayResults() {
  document.querySelector(".results").style.display = "block";
  clearInterval(timer);
  document.getElementById("stopbtn").style.display = "none";
  userInput.disabled = true;

  let timeTaken = 1;
  if (time != 0) {
    timeTaken = (60 - time) / 60; // Convert to minutes (was /100, fixed to /60)
  }

  // Calculate WPM (Words per minute = characters/5 divided by minutes)
  let wpm =
    timeTaken > 0 ? (userInput.value.length / 5 / timeTaken).toFixed(2) : "0";
  document.getElementById("wpm").innerText = wpm + " wpm";

  // Calculate accuracy
  let accuracy =
    userInput.value.length > 0
      ? Math.round(
          ((userInput.value.length - mistakes) / userInput.value.length) * 100
        )
      : 0;
  document.getElementById("accuracy").innerText = accuracy + "%";

  document.getElementById("mistake").innerText = mistakes;
}

function timeReduce() {
  time = 60;
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  if (time == 0) {
    displayResults();
  } else {
    document.getElementById("timer").innerHTML = --time + "s";
  }
}
