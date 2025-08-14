const arrayAvg = (array) => {
    let ans = 0;
    for(let i=0; i<array.length; i++) {
        ans += array[i];
    }
    return ans /= array.length;
}

let array = [10, 30, 20, 10, 20];
console.log(arrayAvg(array));
