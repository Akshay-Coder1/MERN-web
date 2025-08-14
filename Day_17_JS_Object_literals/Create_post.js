const post = {
    username: "@akshaywalunjkar",
    content: "This is me....🫥",
    likes: 170,
    reposts: 4,
    tags: ["@xyz", "@abc"]
};
console.log(post);
//Get method

// post["likes"];
console.log(post["likes"]);
console.log(post.likes);

let a = "likes";  //This will work
console.log(post[a]);

// let b = likes;  // This will not work
// console.log(post[b]);

const obj = {
    1: "a",
    2: "b",
    null: "c",
    true: "d",
    undefined: "e",
}
// We cam also give "" ex console.log(obj[""]); for all
console.log(obj[1]);
console.log(obj[2]);
console.log(obj[null]);
console.log(obj[undefined]);
console.log(obj[true]);
// console.log(obj.1);  Not work
// console.log(obj.2);  Not work
console.log(obj.null);
console.log(obj.undefined);
console.log(obj.true);