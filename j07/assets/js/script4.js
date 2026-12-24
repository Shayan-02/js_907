let winner = false;

function guess_number(number){
    let correctNumber = Math.floor(Math.random() * max);
    if (number == correctNumber){
        winner = true;
    }
    else if (correctNumber > number) {
        alert("enter heiger number")
    }
    else {
        alert("enter lower number")
    }
}

for (let i = 1; i <= 3; i++){
    let num = +prompt(`enter choice${i}`);
    guess_number(num);
    if (winner){
        break;
    }
}

if (winner){
    alert("you win");
} else {
    alert("Game over")
}