async function greet() {
    // throw "404 error";
    return "hello";
}

greet()
.then( (result)=>{
    console.log("promise was resolved");
    console.log(result);
}) 
.catch( (result)=> {
    console.log("promise was rejected");
    console.log(result);
})


let demo = async () => {
    return "this is another style"
}
console.log(demo());