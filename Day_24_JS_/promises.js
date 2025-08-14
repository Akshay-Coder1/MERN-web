function savetoDB(data) {
    let internetspeed = Math.floor(Math.random()*10)+1;
    return new Promise( (resolve, reject)=> {
        if(internetspeed > 4) {
            resolve("Success: data was saved.");
        } else {
            reject("Failure: data was not saved.");
        }
    });
}
// console.log(savetoDB("hii"));

// savetoDB("hii").then( ()=> {
//     console.log("promise was resolved");
// })
// .catch( ()=> {
//     console.log("promise was rejected");
// });

savetoDB("hello")
    .then( (result)=> {
        console.log("data 1: resolve");
        console.log(result);
        return savetoDB("hello 2");
    })
    .then( (result)=> {
        console.log("data 2 is resolve");
        console.log(result);
        return savetoDB("hello 3");
    })
    .then( (result)=> {
        console.log("data 3: resolve");
        console.log(result);
    })
    .catch( (error)=> {
        console.log("reject");
        console.log(error);
    });