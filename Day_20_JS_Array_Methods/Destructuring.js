let names = ["tony", "peter", "xyz", "jack", "Ryukendo"];
// let winner = names[0];
// let runnerup = names[1];
// let secondrunnerup = names[2];

// to simplify thse we use this

let [winner, runnerup, secondrunnerup] = names;

let [winner1, runnerup2, ...others] = names;

//  for Objects
let student = {
    name: "abc",
    id: 1,
    username: "abcdadjfnj",
    password: "123456",
    city: "pune"
};
// let {username, password} = student;
let {username: user, password: pass} = student;
let {city = "Mumbai"} = student;