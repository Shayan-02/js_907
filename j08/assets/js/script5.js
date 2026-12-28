function fibonachi(number) {
    let f1 = 1;
    let f2 = 1;
    for (let i = 3; i <= number; i++){
        temp = f1;
        f1 = f2
        f2 = temp + f1
    }
    return f2;
}

console.log(fibonachi(1250));
