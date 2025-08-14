let para1 = document.createElement('p');
para1.innerHTML = "Hey I'm Red!";
document.querySelector('body').append(para1);
para1.classList.add("red");

let h3 = document.createElement('h3');
h3.innerHTML = "hey I am h3!";
document.querySelector('body').append(h3);
h3.classList.add('blue');

let div = document.createElement('div');
let h1 = document.createElement('h1');
let p2 = document.createElement('p');
h1.innerText = "I'm in a div";
p2.innerText = "I'm in a  div para";
// document.querySelector('body').append(div);
// div.classList.add('bg');
div.append(h1);
div.append(p2);
div.classList.add('bg');
document.querySelector('body').append(div);


// Create a new input and button element on the page using JavaScript only. Set the
// text of button to "Click me'
let inField = document.createElement('input');
let but = document.createElement('button');

but.innerText = "Click Me";
document.querySelector('body').append(inField);
document.querySelector('body').append(but);
inField.placeholder = "User";
// Qs2. Add following attributes to the element :
// Change placeholder value of input to "username"
// Change the id of button to "btn'
inField.setAttribute("placeholder", "Username");
// inField.placeholder = "Username";
but.setAttribute("id", "btn");
// btn.innerText = "hii";

// Qs3. Access the btn using the querySelector and button id. Change the button background
// color to blue and text color to white.
let btn = document.querySelector('#btn');
btn.classList.add("btnStyle");

// Qs4. Create an hl element on the page and set its text to "DOM Practice" underlined.
// Change its color to purple.

let h11 = document.createElement('h1');
document.querySelector('body').append(h11);
h11.innerHTML = "<u>DOM Practice</ul";
h11.classList.add("undercol");



// Qs5. Create a p tag on the page and set its text to "Apna College Delta Practice",
// where Delta is bold.
let p1 = document.createElement("p");
document.querySelector('body').append(p1);
p1.innerHTML="<b>Apna College Delta Practice</b>";
