let movie = "IronMan";
let guess = prompt("Enter your movie");
while((guess != movie) && (guess != "quit")) {
    console.log("Wrong Geuss");
    guess = prompt("Enter your movie");
}