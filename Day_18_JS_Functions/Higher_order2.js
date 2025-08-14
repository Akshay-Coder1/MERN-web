
// function odd(n) {
//     console.log(!(n%2) == 0);
    
// }

function OddEvenFactory(request) {
    if(request == "odd") {
       return function(n) {
            console.log(!(n%2 == 0));
        }
    }
    else if(request == "even"){
       return function(n) {
            console.log((n%2) == 0);
        }
    }else{
        console.log("Wrong Request");
    }
}
let request = "odd";
console.log(OddEvenFactory(request));

