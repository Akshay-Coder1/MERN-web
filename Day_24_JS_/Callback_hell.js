let h2 = document.querySelector("h2");

// function changeColor(color, time, nextcolor) {
//     setTimeout( ()=> {
//         h2.style.color = color;
//         if(nextcolor) nextcolor();
//     }, time);
// }
// changeColor("red", 1000, ()=> {
//     changeColor("blue", 1000, ()=> {
//         changeColor("green", 1000, ()=> {
//             changeColor("yellow", 1000);
//         })
//     })
// });

// Callback hell is a problem that can be solved using promises

// Using Promise
// function changeColor(color, time) {  

//     return new Promise( (resolve, reject) => {
//         setTimeout ( ()=> {
//             resolve(h2.style.color = color);
//             // resolve("j");
//         }, time);
//     });
// }

// changeColor("red", 1000)
//     .then( ()=> {
//         return changeColor("blue", 1000);
//     })
//     .then( ()=> {
//         return changeColor("green", 1000);
//     })
//     .then( ()=> {
        
//     });
    
// Using async await
function colorChange(color, time) {
    return new Promise( (resolve, reject)=> {
        setTimeout( ()=> {
            resolve(h2.style.color = color);
            resolve("color changed");
        }, time);
    });
}
async function demo() {
    await colorChange("red", 1000);
    await colorChange("blue", 1000);
    await colorChange("green", 1000);

}
demo();