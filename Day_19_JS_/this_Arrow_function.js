const student = {
    name: "XYZ",
    marks: 70,
    prop: this,
    getName: function() {
        console.log(this);
        return this.name;
    },
    getAvg: ()=> {
        console.log(this);
       return this.marks;
    },
    getInfo1: function() {
        setTimeout(function () {
            console.log(this);
        }, 2000);
    },
    getInfo2: function() {
        setTimeout( ()=> {
            console.log(this);
        }, 2000);
    }
};