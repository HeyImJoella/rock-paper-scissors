const options = ["Rock", "Paper", "Scissors"];

const emojiMap = {
  Rock: "✊",
  Paper: "✋",
  Scissors: "✌️",
};

function getRandomComputerResult() {
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

function hasPlayerWonTheRound(playerChoice, computerChoice) {
  return (
    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Scissors" && computerChoice === "Paper") ||
    (playerChoice === "Paper" && computerChoice === "Rock")
  );
}

let playerScore = 0;
let computerScore = 0;

function getRoundResults(userOption) {
  const computerResult = getRandomComputerResult();

  if (hasPlayerWonTheRound(userOption, computerResult)) {
    playerScore++;
    return {
      message: `${emojiMap[userOption]} beats ${emojiMap[computerResult]} — YOU WIN! 🎉`,
      computerChoice: computerResult,
      result: "player",
    };
  } else if (computerResult === userOption) {
    return {
      message: `Both chose ${emojiMap[userOption]} — IT'S A TIE! 🤝`,
      computerChoice: computerResult,
      result: "tie",
    };
  } else {
    computerScore++;
    return {
      message: `${emojiMap[computerResult]} beats ${emojiMap[userOption]} — YOU LOSE! 💀`,
      computerChoice: computerResult,
      result: "computer",
    };
  }
}

const playerScoreSpanElement = document.getElementById("player-score");
const computerScoreSpanElement = document.getElementById("computer-score");
const roundResultsMsg = document.getElementById("results-msg");
const winnerMsgElement = document.getElementById("winner-msg");
const optionsContainer = document.querySelector(".options-container");
const resetGameBtn = document.getElementById("reset-game-btn");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const playerFighter = document.querySelector(".player-fighter");
const computerFighter = document.querySelector(".computer-fighter");

function showResults(userOption) {
  playerFighter.classList.remove("win", "lose");
  computerFighter.classList.remove("win", "lose");
  roundResultsMsg.className = "";

  playerFighter.classList.add("shake");
  computerFighter.classList.add("shake");

  setTimeout(() => {
    playerFighter.classList.remove("shake");
    computerFighter.classList.remove("shake");

    const roundData = getRoundResults(userOption);

    playerChoiceEl.textContent = emojiMap[userOption];
    computerChoiceEl.textContent = emojiMap[roundData.computerChoice];

    roundResultsMsg.innerText = roundData.message;
    computerScoreSpanElement.innerText = computerScore;
    playerScoreSpanElement.innerText = playerScore;

    if (roundData.result === "player") {
      roundResultsMsg.className = "player-win";
      playerFighter.classList.add("win");
      computerFighter.classList.add("lose");
    } else if (roundData.result === "computer") {
      roundResultsMsg.className = "computer-win";
      computerFighter.classList.add("win");
      playerFighter.classList.add("lose");
    } else {
      roundResultsMsg.className = "tie";
    }

    if (playerScore === 3 || computerScore === 3) {
      if (playerScore === 3) {
        winnerMsgElement.innerText = "🏆 YOU WON THE GAME! 🏆";
        winnerMsgElement.className = "player-wins";
      } else {
        winnerMsgElement.innerText = "💀 GAME OVER — COMPUTER WINS 💀";
        winnerMsgElement.className = "computer-wins";
      }

      resetGameBtn.style.display = "flex";
      optionsContainer.style.display = "none";
    }
  }, 500);
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  playerScoreSpanElement.innerText = playerScore;
  computerScoreSpanElement.innerText = computerScore;
  playerChoiceEl.textContent = "❓";
  computerChoiceEl.textContent = "❓";
  playerFighter.classList.remove("win", "lose");
  computerFighter.classList.remove("win", "lose");
  roundResultsMsg.className = "";
  optionsContainer.style.display = "block";
  resetGameBtn.style.display = "none";
  winnerMsgElement.innerText = "";
  winnerMsgElement.className = "";
  roundResultsMsg.innerText = " ";
}

resetGameBtn.addEventListener("click", resetGame);

const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");

rockBtn.addEventListener("click", function () {
  showResults("Rock");
});

paperBtn.addEventListener("click", function () {
  showResults("Paper");
});

scissorsBtn.addEventListener("click", function () {
  showResults("Scissors");
});
