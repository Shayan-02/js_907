// Add your JavaScript code here

function charge(number) {
    let minute = 0;
    for (let i = number; i > 0; i--) {
        minute += i;
    }
    return minute;
}

console.log(charge(5));
