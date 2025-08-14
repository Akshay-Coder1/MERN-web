for(let i=1; i<=5; i++) {
    if(i == 3) {
        break;
    }
    console.log(i);
}

let fruits = ["mango", "Banana", "Apple", "Chickoo"];

for(let i=0; i<fruits.length; i++) {
   
    console.log(fruits[i]);
}

let vehicle = [["Splendor", "Unicorn", "Shine", "Pulsar"], ["Audi", "BMW", "Mercedes", "TATA"]];
for(let i=0; i<vehicle.length; i++) {
   for(let j=0; j<vehicle[0].length; j++) {
    console.log(vehicle[i][j]);
   }
}
