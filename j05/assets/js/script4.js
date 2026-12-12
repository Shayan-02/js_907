let i = 1;

while (i <= 20){
    if (i == 17) break;
    else if (i == 7 || i == 13) {
        i++;
        continue;
    }
    console.log(i);
    i++;
}

console.log("salam");
