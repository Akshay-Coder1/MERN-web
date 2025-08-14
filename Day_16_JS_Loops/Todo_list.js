let todo = [];
let req = prompt("Enter your request");
while(true) {
    if(req == 'Quit') {
        console.log("Quiting the app");
        break;
    }
    if(req == "List") {
        console.log("----------------------------------");
        for(let i=0; i<todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("----------------------------------");
    }
    else if(req == "Add") {
        let task = prompt("Enter your task that you want to add.");
        todo.push(task);
        console.log("Task Added");
    }
    else if(req == "Delete") {
        let index = prompt("Enter your index to delete it")
        todo.splice(index, 1);
        console.log("Task Deleted");
    }
    else {
        console.log("Wrong Request...");
    }
    req = prompt("Enter your request");
}