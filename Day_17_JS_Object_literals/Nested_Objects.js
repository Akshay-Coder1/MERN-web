
//  Object of Object
const classInfo = {
    Akshay: {
        city: "Pune",
        Education: "BE IT"
    },
    XYZ: {
        city: "SambhajiNagar",
        Education: "BSC"
    },
    ABC: {
        city: "Mumbai",
        Education: "B Pharm"
    }
};
console.log(classInfo);
console.log(classInfo.Akshay);
console.log(classInfo.ABC);
console.log(classInfo.ABC.city);
classInfo.ABC.city = "Delhi";
console.log(classInfo.ABC.city);
console.log(classInfo.ABC);


//  Array of Object
const classDemo = [
    {
        name: "Akshay",
        grade: "A",
        city: "Pune"
    },
    {
        name: "XYZ",
        grade: "A+",
        city: "Mumbai"
    }
];
console.log(classDemo);
console.log(classDemo[0]);
console.log(classDemo[1]);
console.log(classDemo[1].grade);
classDemo[1].grade = "O";
console.log(classDemo[1].grade);
console.log(classDemo[1]);