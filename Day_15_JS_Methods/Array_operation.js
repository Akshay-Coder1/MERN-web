
let car = ["Audi", "BMW", "Mercedez-Benz"];
console.log(car);
car.push("TATA");
console.log(car);

car.pop();

console.log(car);

car.unshift("Mahindra");
console.log(car);

car.shift();
console.log(car);

car[7] = "DS";
console.log(car);
car.pop();
console.log(car);

// concat
let Bike = ["Shine", "Unicorn"];
let allVehicle = car.concat(Bike);
console.log(allVehicle);
// reverse
console.log(Bike.reverse());
console.log(Bike);

// slice()
let color = ["Red", "Blue", "Green", "Yellow", "Pink", "White"];
console.log(color.slice());
console.log(color.slice(2));
console.log(color.slice(2,4));
console.log(color.slice(-2));

let col = ["Red", "Blue", "Green", "Yellow", "Pink", "White"];
console.log(col.splice(2));
console.log(col);
console.log(col.splice(0, 1));
console.log(col);
console.log(col.splice(0, 1, "Black", "Grey"));
console.log(col);
console.log(col.splice(1, 1, "Orange"));
console.log(col);

// sort
console.log(car.sort()); // only works with string and character


let followers = ["a", "b", "c", "d"];
let blocked = followers.shift();
console.log(followers);
console.log(blocked);
