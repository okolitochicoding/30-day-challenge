const h1=document.querySelector('h1');
const image = document.querySelector("img");
const list = document.querySelector("ul");
const item = document.createElement("li");
const button = document.querySelector("button");
const body = document.querySelector('body');



h1.textContent='DOM Manipulation';
h1.style.color='palevioletred';
h1.classList.add("highlight");
h1.classList.remove("highlight");
h1.classList.toggle("highlight");
image.title='Halo'
item.textContent = "Gaming";
list.append(item);
body.style.backgroundColor = " rgb(59, 21, 95)";