const student = {
    name: "Akshay",
    eng: 70,
    math: 80,
    sci: 80,
    getAvg() {
        let avg = (this.eng + this.math + this.sci)/3;
        console.log(`${this.name} has an Average of marks is ${avg}`)
    }
}
student.getAvg();
function getAvg() {
    console.log(this)
}
getAvg();