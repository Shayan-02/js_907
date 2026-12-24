console.log("salam");

// voroodi ❌
// khorooji ❌
function say_hello(){
    console.log("salam");
}

// voroodi ✅
// khorooji ❌
function say_hello2(name) {
    console.log(`salam ${name}`);
}

// voroodi ❌
// khorooji ✅
function say_hello3(){
    return "salam";
}

// voroodi ✅
// khorooji ✅
function say_hello4(name) {
    return `salam ${name}`
}

say_hello();
say_hello2("ali");
console.log(say_hello3());
console.log(say_hello4("ali"));