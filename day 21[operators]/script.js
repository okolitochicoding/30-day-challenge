let num = 10;
let num2 = 5;

// Arithmetic operators
console.log(num + num2);
console.log(num - num2);
console.log(num * num2);
console.log(num / num2);
console.log(num % num2);

// Shortcuts
num += 5;
console.log(num); // 15

num++;
console.log(num); // 16

let a = 20;
let b = 10;

console.log(a > b);   // true
console.log(a < b);   // false
console.log(a >= b);  // true
console.log(a <= b);  // false
console.log(a === b); // false
console.log(a !== b); // true

let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote yet.");
}

let score = Number(prompt("Enter your score:"));

if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

let username = "Victor";
let password = "12345";

if (username === "Victor" && password === "12345") {
    console.log("Login successful");
} else {
    console.log("Incorrect username or password");
}

let day = "Saturday";

if (day === "Saturday" || day === "Sunday") {
    console.log("It's the weekend!");
} else {
    console.log("It's a weekday.");
}

let isLoggedIn = true;

console.log(!isLoggedIn); // false