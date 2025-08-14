let num = 70;
if((num % 10) == 0) {
    console.log(`Number ${num} is divisible by 10`);
}
else{
    console.log(`Number ${num} is not divisible by 10`)
}

// let name = prompt("Enter your Name:");
// let age = prompt("Enter your Age:");
// alert(`My Name is ${name} and I am ${age} Years Old.`);


let str = "ability";
if((str[0] == 'A' || str[0] == 'a') && (str.length > 5)) {
    console.log(`String ${str} is a Golden String.`);
}
else {
    console.log(`String ${str} is not a Golden String.`);
}

let n1 = 14;
let n2 = 39;
let n3 = 7;
if(n1 > n2 && n1 > n3) {
    console.log(`${n1} is greater`);
}
else if(n2>n1 && n2 > n3) {
    console.log(`${n2} is greater`);
}
else{
    console.log(`${n3} is greater`);
}


let d1 = 32, d2 = 42;
if((d1 % 10) == (d2 % 10)) {
    console.log(`yes ${d1%10}`);
}
else {
    console.log("No");
}


let quart = 3;
typeof quart;
switch(quart) {
    case 1:
        console.log("January, February, March");
        break;
    case 2:
        console.log("April, May, June");
        break;
    case 3:
        console.log("July, August, September");
        break;
    case 4:
        console.log("October, November, December");
        break;
    default:
        console.log("Invalid Entry");
}