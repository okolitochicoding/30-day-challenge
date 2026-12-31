function greet(name) {
    console.log(`Hello, ${name}! Welcome.`);
}
greet("Victor");


function add(a, b) {
    return a + b;
}

const result = add(10, 20);

console.log(result);

function calculateDiscount(price, percent) {
    const discount = price * (percent / 100);
    return price - discount;
}

const finalPrice = calculateDiscount(10000, 20);

console.log(finalPrice);

function isAdult(age) {
    return age >= 18;
}
if (isAdult(20)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}


function addition(a, b) {
    return a + b;
}
const additup = (a, b) => a + b;


function welcome(name = "friend") {
    console.log(`Hello, ${name}!`);
}

welcome();
welcome("Victor");