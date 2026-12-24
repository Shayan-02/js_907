let counter = 0;
let sum_numbers = 0;
while (true){
    number = +prompt("enter a number");
    if (number < 0) {
        break
    }
    else{
        counter++;
        sum_numbers += number;
    }
}

let avg = sum_numbers / counter

alert(avg)