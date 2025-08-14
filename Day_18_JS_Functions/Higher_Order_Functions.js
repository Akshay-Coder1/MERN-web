function multigreet(greet, count) {
    for(let i=1; i<=count; i++) {
        greet();
    }
}

function greet() {
    console.log("hello");
}

multigreet(function(){console.log("hey");}, 10);
multigreet(greet, 10);