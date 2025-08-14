let url = "https://catfact.ninja/fact";
fetch(url)
    .then( (response) => {
        console.log(response);
        return response.json();
    })
    .then( (data) => {
        console.log("data 1: ", data.fact);
        return fetch(url);
    })
    .then( (response) => {
        console.log(response);
        return response.json();
    })
    .then( (data) => {
        console.log("data 2: ", data.fact);
    })
    .catch( (error) => {
        console.log("Weak Connection",error);
    })
    console.log("This will print before the jokes message that means it does not wait for the the request to process.");