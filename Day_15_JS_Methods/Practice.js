let str = "help!";
let newstr = str.trim().toUpperCase();
console.log(str);
console.log(newstr);

let name = "ApnaCollege";
console.log(name.slice(4, 9));
console.log(name.indexOf("na"));
console.log(name.replace("Apna", "Our"));
let newName = name.slice(4);
console.log(newName.replace("l", "t"));

// or
console.log(name.slice(4).replace("l", "t"));


console.log(name.slice(4).replace("l", "t").replace("l", "t"));
