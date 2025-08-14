let obj = {
    name: "Akshay",
    roll_no: 71,
    City: "Pune"
};
// console.log(typeof obj); -> object
console.log(JSON.stringify(obj)); // To parse a JS object into JSON.

let JsonRes = '{"name":"Akshay","roll_no":71,"City":"Pune"}';
console.log(JSON.parse(JsonRes)); // To parse a string data into a JS object.