function sum(...args) {
   return args.reduce( (add, el) => add+el );
}
console.log(sum(1,3,2,5,4,3,5));

function min(...argss) {
    return argss.reduce( (min, el)=> {
        if(min < el) {
            return min;
        } else {
            return el;
        }
    });
}
console.log(min(3,2,5,4,3,5));