//Example for of loop
let str = "Krishna"
for (let ch of str) {
    console.log(ch)
}
//Example for in loop
let ank = "jai shree shyam"
for (let ch in ank) {
    console.log(ch)
}
for (i = 0; i < 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

let str = "alphabuyeksyeload"
let vowelCount = 0;
let consonantCount = 0;
for (let ch of str) {
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" || ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U") {
        vowelCount++
    } else {
        consonantCount++
    }

}
console.log("vowelCount=", vowelCount);
console.log("consonantCount=", consonantCount);

let n = Number(prompt("Enter a number :"))
let sum = 0;

for (let i = 0; i <= n; i++) {
    sum = sum + i
    console.log("sum=", sum);

}

let m = Number(prompt("Enter a first number  :"))
let n = Number(prompt("Enter a number :"))
let sum = 0;

for (let i = m; i <= n; i++) {
    sum = sum + i
    console.log("sum=", sum);

}

let n = Number(prompt("Enter a number :"))
for (let i = 1; i <= n; i++) {
    if (i % 2 !== 0)
        console.log(i)
}

let str = "jai shree shyam"
for (let ch of str) {
    console.log(ch)

}