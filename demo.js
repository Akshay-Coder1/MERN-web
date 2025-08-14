console.log("hello hiii....");
let pencilPrice = 10;
let erasorPrice = 5;
// let total = "The total price is: " + (pencilPrice + erasorPrice) +" Rupees.";
let total = `The total price is: ${pencilPrice + erasorPrice} rupees. `
console.log(total);
// console.log("The total price is:",pencilPrice + erasorPrice,"Rupees.");

let color = "red";
if(color == "red") {
    console.log("Stop");
}
else if(color == "yellow") {
    console.log("Slow Down");
}
else if(color == "green") {
    console.log("GO");
}
else {
    console.log("Traffic light is broken!")
}


let name = prompt("Enter your name ");
alert("My name is: "+name);