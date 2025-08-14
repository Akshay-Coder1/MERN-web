let str = "ApnaCollege";
for (character of str) {
    console.log(character);
}

let fruits = ["Mango", "Apple", "Chickoo", "Banana", "WaterMelon"];
for(f of fruits) {
    console.log(f);
}

// Nested for of loops
let vehicle = [["Splendor", "Unicorn", "Shine", "Pulsar"], ["Audi", "BMW", "Mercedes", "TATA"]];
for(veh of vehicle) {
    for(onePart of veh) {
        console.log(onePart);
    }
}