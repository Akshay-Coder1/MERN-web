// Write a JavaScript function that returns array elements larger than a number.

let number = [10, 49, 2, 4, 55, 77, 3, 6, 2, 34];
let threshold = 15;
function greaterElements(number, threshold) {
    for(let i=0; i<number.length; i++) {
        if(number[i] >= threshold) {
            console.log(number[i]);
        }
    }
}
greaterElements(number, threshold);

// Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh” ans = “abcdefgh”

let str = "abcdabcdefgggh";
let ans = "";
function uniqueElement(str, ans) {
  
   for(let i=0; i<str.length; i++) {
    let curr = str[i];
     if(ans.indexOf(curr) == -1) {
        ans += curr;
     }
   }
   console.log(ans);
}

uniqueElement(str, ans);

// Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"] output :

// "United States of America"

let country = ["Australia", "Germany", "United States of America", "jdjncjdnsn"];
let prev = "";
function large(country, prev) {
    for(let i=0; i<country.length; i++) {
        if(country[i].length > prev.length) {
            prev = country[i];
        }
    }
    console.log(prev);
}
large(country, prev);


// Write a JavaScript function to count the number of vowels in a String
// argument.
let str2 = "I am Akshay";
function findVowels(str2) {
    let ans2 = ""
    let count = 0
    for(let i=0; i<str2.length; i++) {
        let currchar = str2.charAt(i);
        if(currchar == 'a' || currchar == 'e' || currchar == 'i' || currchar == 'o' || currchar == 'u' || currchar == 'A' || currchar == 'E' || currchar == 'I' || currchar == 'O' || currchar == 'U' ) {
            console.log(currchar);
            count++;
        }
            
    }
    console.log(count);
}
findVowels(str2);


// Write a JavaScript function to generate a random number within a range
// (start, end).
let start = 10;
let end = 50;

function rand(start, end) {
    let diff = end - start;
    let ans = Math.floor(Math.random()*diff)+start
    console.log(ans);
}
rand(start, end);