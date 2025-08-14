let array = [1, 2, 3, 4, 5, 6, 7];

// function print(el) {
//     console.log(el);
// }
// array.forEach(print);


// array.forEach((el)=> {
//     console.log(el);
// });

array.forEach( function print(el) {
    console.log(el);
});



let student = [
    {
        name: "xyz",
        marks: 70
    },
    {
        name: "abc",
        marks: 80
    },
    {
        name: "pqr",
        marks: 90
    }
];
student.forEach( (stud)=> {
    console.log(stud.marks);
});