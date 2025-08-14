const student = {
    name: "Akshay",
    rollNo: 72,
    Address: "Pune"
};
console.log(student);
student.rollNo = 71; 
console.log(student);

student.age = 21;
console.log(student);

delete student.age;
console.log(student);
