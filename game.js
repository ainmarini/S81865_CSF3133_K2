// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game after validating player name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Randomly selects rock, paper, or scissors for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays a single round and updates images, score, result text, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update both choice images
  document.getElementById("playerImg").src = playerChoice + ".jpg";
  document.getElementById("computerImg").src = computerChoice + ".jpg";

  let outcomeText = "";
  let outcomeCategory = "";

  // Determine winner using if...else
  if (playerChoice === computerChoice) {
    outcomeCategory = "Draw";
    outcomeText = "It's a Draw! Both chose " + playerChoice + ".";
    draws++;
    document.getElementById("draws").innerHTML = draws;
    document.getElementById("result").style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcomeCategory = "Win";
    outcomeText = "You Win! " + playerChoice + " beats " + computerChoice + ".";
    wins++;
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("result").style.color = "green";
  } else {
    outcomeCategory = "Lose";
    outcomeText = "You Lose! " + computerChoice + " beats " + playerChoice + ".";
    losses++;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("result").style.color = "red";
  }

  // Display round result and record outcome
  document.getElementById("result").innerHTML = outcomeText;
  results.push(outcomeCategory);

  // Append new row to history table body
  const newRow =
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcomeCategory + "</td>" +
    "</tr>";
  document.getElementById("historyBody").innerHTML += newRow;
}

// Counts wins using a for loop and displays rounded win percentage
function showSummary() {
  const totalRounds = results.length;
  let winCount = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = totalRounds === 0 ? 0 : Math.round((winCount / totalRounds) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Resets scores, arrays, history rows, result message, and summary
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("historyBody").innerHTML = "";
}