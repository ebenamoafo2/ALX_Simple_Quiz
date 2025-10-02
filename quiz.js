function checkAnswer() {
  const correctAnswer = "4"; // keep as string to match input value

  // Get selected radio input
  const selectedOption = document.querySelector('input[name="quiz"]:checked');

  if (!selectedOption) {
    document.getElementById("feedback").textContent = "Please select an answer!";
    return;
  }

  const userAnswer = selectedOption.value;

  // Compare values
  if (userAnswer === correctAnswer) {
    document.getElementById("feedback").textContent = "Correct! Well done.";
  } else {
    document.getElementById("feedback").textContent = "That's incorrect. Try again!";
  }
}

// Attach event listener
document.getElementById('submit-answer').addEventListener('click', checkAnswer);
