let btn = document.createElement('button');
document.querySelector('body').append(btn);
btn.innerHTML = "Click me!";
// onclick
// btn.onclick = function() {
//     alert("Button clicked!");
// }

// btn.onclick = function ab() {
//     alert("Works this also");
// }

// btn.onclick = () => {
//     alert(" Works this also");
// }


// addEventListener(event, callback function)
// btn.addEventListener("click", ()=> {
//     alert("Hey hello!");
// });

// btn.addEventListener("click", function(){
//     alert("Both works one after other..");
// });

btn.addEventListener("dblclick", function() {
    alert("Double click");
});

btn.addEventListener("mouseenter", ()=> {
    console.log("mouse cursor on the button")
});
btn.addEventListener("mouseleave", ()=> {
    console.log("Mouse Cursor is out of the button");
});
btn.addEventListener("mousemove", ()=> {
    console.log("mouse moved on the button");
});