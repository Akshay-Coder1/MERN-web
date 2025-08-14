// Key value pair method
const calculators = {
    add: function(a, b) {
        return a+b;
    },
    sub: function(a, b) {
        return a-b;
    }
};

console.log(calculators.add(10, 5));

const calculator = {
    add(a, b) {
        return a+b;
    },
    sub(a,b) {
        return a-b;
    }
};
console.log(calculator.add(2, 5));
