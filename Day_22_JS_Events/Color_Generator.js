// let btn = document.createElement("button");
// document.querySelector("body").append(btn);
// btn.innerHTML="Color Generator";

// let div1 = document.createElement("div");
// document.querySelector("body").append(div1);
// div1.innerText = "This is your color."
// div1.classList.add("d1");

let btn = document.querySelector("#btn");

btn.addEventListener("click", function r1() {
    // console.log("Change color 0 - 255");
    let h2 = document.querySelector("#h2");
    let randomColor = rand();
    h2.innerText = randomColor;
    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;
});

 function rand() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}