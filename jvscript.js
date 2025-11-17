let randomNumber = Math.floor(Math.random() * 100) + 1;

let guess = 0;

while (guess !== randomNumber) {
    guess = Number(prompt("Guess a number between 1 and 100:"));

    if (guess > randomNumber) {
        alert("Too high! Try again.");
    } else if (guess < randomNumber) {
        alert("Too low! Try again.");
    } else {
        alert("Correct! The number was " + randomNumber);
    }
}
