

function checkAnswer() {
    const correctAnswer = 4;
    const userAnswer = document.querySelector('input[name="quiz"]:checked');

    if(correctAnswer === userAnswer){
        document.getElementById("feedback").textContent = "Correct! Well done.";
    }else {
        document.getElementById("feedback").textContent = "That's incorrect. Try again!";
    }

    
}

document.getElementById('submit-answer').addEventlistener('click', checkAnswer);