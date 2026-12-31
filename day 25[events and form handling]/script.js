const display = document.querySelector("#display");
const addButton = document.querySelector("#addButton");
const subtractButton = document.querySelector("#subtractButton");
const resetButton = document.querySelector("#resetButton");
const usernameInput = document.querySelector("#usernameInput");
const greeting = document.querySelector("#greeting");
const form = document.querySelector("#signupForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const message = document.querySelector("#message");
const name = nameInput.value;
const email = emailInput.value;
let counter = 777;




function addOne() {
    counter ++;
    display.textContent = counter;
};
addButton.addEventListener("click", addOne);

function subone(){
    counter --;
    display.textContent=counter;
};
subtractButton.addEventListener('click',subone);

function resetcounter(){
    display.textContent=777;
};
resetButton.addEventListener('click',resetcounter);


function namefunc() {
    greeting.textContent = `Hello, ${usernameInput.value}!`;
};
usernameInput.addEventListener("input", namefunc);


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value
    const email = emailInput.value

    if (name === "" || !email.includes("@")) {

        message.textContent = "Please enter a valid name and email.";

        message.classList.add("error");
        message.classList.remove("success");

    } else {

        message.textContent = "Registration successful!";

        message.classList.add("success");
        message.classList.remove("error");

        form.reset();

    }

});