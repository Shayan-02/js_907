// Add your JavaScript code here

const arr = ["ali", "reza", "mohammad"];
// console.log(arr);

arr.push("saeed");
arr.push("mohammad reza");
arr.push("amir");
arr.push("amir ali");
arr.push("amir mohammad");

let last = arr.pop()

console.log(`last: ${last}`);

arr.shift()

arr.unshift("sara")

for (let i = 0; i < arr.length; i++){
    console.log(i + 1,  ":", arr[i]);
}
