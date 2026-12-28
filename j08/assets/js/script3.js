function charge(number) {
    if (number === 1){
        return 1
    }
    else {
        return number + charge(number - 1)
    }
}

console.log(charge(10));
