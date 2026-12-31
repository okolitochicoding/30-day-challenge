const hobbies = ["Football", "Coding", "Gaming", "Reading", "Music"];

console.log(hobbies[0]);
console.log(hobbies.length);

// Add an item
hobbies.push("Swimming");
console.log(hobbies);

// Remove the last item
hobbies.pop();
console.log(hobbies);

// Change an item
hobbies[1] = "Web Development";
console.log(hobbies);

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let number = 7;

for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

for (const hobby of hobbies) {
    console.log(hobby);
}

let count = 5;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Go!");

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const number of numbers) {
    total += number;
}

console.log(total);