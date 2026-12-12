let num1 = +prompt("enter number1");
let num2 = +prompt("enter number2");
let num3 = +prompt("enter number3");

let avg = (num1 + num2 + num3) / 3;

if (num1 >= 0 && num1 <= 20) {
    if (num2 >= 0 && num2 <= 20) {
        if (num3 >= 0 && num3 <= 20) {
            if (avg >= 16) {
                alert(`your average is ${avg}\nypur grade is A`);
            } else if (avg >= 14) {
                alert(`your average is ${avg}\nypur grade is B`);
            } else if (avg >= 12) {
                alert(`your average is ${avg}\nypur grade is C`);
            } else if (avg >= 10) {
                alert(`your average is ${avg}\nypur grade is D`);
            } else {
                alert(`your average is ${avg}\nypur grade is D`);
            }
        } else {
            alert(`${num3} is invalid\nenter valid number (0 - 20)`);
        }
    } else {
        alert(`${num2} is invalid\nenter valid number (0 - 20)`);
    }
} else {
    alert(`${num1} is invalid\nenter valid number (0 - 20)`);
}

// else {
//     if (num1 > 20 || num1 < 0) alert()
//     if (num2 > 20 || num2 < 0) alert()
//     if (num3 > 20 || num3 < 0) alert()
// }
