function demo(a) {
    if(a < 18) {
        return "Not Adult";
    }else {
        return "Adult";
    }
}

console.log(demo(21));

function getSum(n) {
    let sum = 0;
    for(let i=0; i<=n; i++) {
        sum += i;
    }
    return sum;
}

console.log(getSum(10));

let arr1 = ["hi", "hello", "i", "am"];
function f1(arr1) {
    let result = "";
    for(let i=0; i<arr1.length; i++) {
        result += arr1[i];
    }
    return result;
}

console.log(f1(arr1));