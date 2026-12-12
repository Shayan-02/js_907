let start = 1;
let end = 20;

let i = start;

while (i <= end){
    if (i % 15 == 0) console.log("fizzbazz");
    else if (i % 5 == 0) console.log("bazz");
    else if (i % 3 == 0) console.log("fizz");
    else console.log(i);
    i++;
}

console.log(start, end);
