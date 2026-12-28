function fibonachi(number){
    if (number == 1 || number == 2) return 1
    else return fibonachi(number - 1) + fibonachi(number - 2)
}


console.log(fibonachi(5));
