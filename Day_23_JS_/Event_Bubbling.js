let div = document.querySelector("#div1");
div.addEventListener("click", function() {
    console.log("Div clicked");
});

let ul = document.querySelector("#ulid");
ul.addEventListener("click", function(event) {
    event.stopPropagation();
    console.log("Ul clicked");
});

let list = document.querySelectorAll("li");
for(li of list) {
    li.addEventListener("click", function(event) {
        event.stopPropagation();
        console.log("list clicked");
    });
}
