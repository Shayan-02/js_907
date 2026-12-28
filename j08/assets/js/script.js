// Add your JavaScript code here

function factorial(number){
    let fact = 1;
    for(let i = number; i > 0; i--){
        fact *= i // fact = fact * i
    }
    return fact
}


console.log(factorial(5));
