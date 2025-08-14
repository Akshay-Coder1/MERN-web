const max = prompt("Enter your Number");
let random = Math.floor(Math.random()*max)+1;
let geuss = prompt("Guess the number.");
console.log(max);
console.log(random);

while(true) {
    if(geuss == "quit") {
        console.log("Quiting from the game...");
        break;
    }
    if(geuss == random) {
        console.log("Congrats you geuss it");
        break;
    }
    else if(max > geuss) {
        geuss = prompt("Geuss was wrong, your value is small");
    } else {
        geuss = prompt("Geuss was wrong, your value is large");

    }
}
