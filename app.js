// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1));

// let attempts = 0;
// let guess;
// running = true;

// while (running) {
//   guess = window.prompt(`Guess a number between ${minNum} and ${maxNum}`);
//   guess = Number(guess);

//   if (isNaN(guess)) {
//     window.alert(`pls enter a valid number`);
//   } else if (guess < minNum || guess > maxNum) {
//     window.alert(
//       `you are MAD! the instruction was to pick a number from 1 to 100 you dumbass  😡😡😡😡😡😡😡!!!!!`
//     );
//   } else {
//     attempts++;
//     if (guess < answer) {
//       window.alert(`too LOW! try again later`);
//     } else if (guess > answer) {
//       window.alert(`too HIGH! try again later`);
//     } else {
//       window.alert(`CORRECT! you had ${attempts} attempts`);
//       running = !running;
//     }
//   }
// }

const errors = document.getElementById("errors");
const number = document.getElementById("number");
const check = document.getElementById("check");
const correct = document.getElementById("correct");
const playAgain = document.getElementById("playAgain");
playAgain.style.display = "none";
const minNum = 1;
const maxNum = 100;
let answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let running = true;
let attempts = 0;

check.addEventListener("click", function () {
  if (!running) {
    errors.textContent = `Game over! Refresh the page to play again.`;
    return;
  }
  let guess = Number(number.value);
  number.value = "";
  if (isNaN(guess) || guess < minNum || guess > maxNum) {
    errors.textContent = `Please enter a number between ${minNum} and ${maxNum}!`;
  } else {
    attempts++;
    if (guess < answer) {
      errors.textContent = "❌❌❌ Too low! Try again.";
    } else if (guess > answer) {
      errors.textContent = "❗❗❗❗Too High! Try again";
    } else {
      errors.textContent = "";
      correct.textContent = `✅✅✅ CORRECT! You got it in ${attempts} attempt${
        attempts > 1 ? "s" : ""
      }!🎉🎉🎉🎉`;
      running = false;
      check.disabled = true;
      playAgain.style.display = "block";
    }
  }
});

function resetGame() {
  answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
  attempts = 0;
  errors.textContent = "";
  correct.textContent = "";
  playAgain.style.display = "none";
  check.disabled = false;
  number.value = "";
  running = true;
  number.focus();
}

playAgain.addEventListener("click", resetGame);
