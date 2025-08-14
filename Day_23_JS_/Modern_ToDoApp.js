let task = document.querySelector("#user1");
let btn = document.querySelector("#btn");
let ul = document.querySelector("#ulid");

btn.addEventListener("click", function(event) {
    console.log(task.value);
    let taskname = task.value;
    let item = document.createElement("li");
    item.innerText = taskname;
    let delbtn = document.createElement("button");
    delbtn.innerText = "Delete";
    delbtn.classList.add("Delete");
    item.appendChild(delbtn);

    
    ul.appendChild(item);
    task.value = "";
});

let delelbtns = document.querySelectorAll(".delete");
ul.addEventListener("click", function(event){
    console.dir(event.target.nodeName);
    if(event.target.nodeName == 'BUTTON') {
         let para = event.target.parentElement;
         para.remove();
    }
})
