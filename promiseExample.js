const myPromise = new Promise((resolve, reject) => {
    // Perform the asynchronous operation here (e.g., fetch, setTimeout)
    setTimeout(() => {
        const success = true; // Or false, depending on the outcome
        if (success) {
            resolve("Data fetched successfully!"); // Resolve with a value
        } else {
            reject("Error fetching data."); // Reject with a reason
        }
    }, 1000); // Simulate an asynchronous operation taking 1 second
});

myPromise.then((reason) => {
    // This code runs if the Promise is fulfilled
    console.log("Success:", reason); // Output: Success: Data fetched successfully!
}).catch((reason) => {
    // This code runs if the Promise is rejected
    console.error("Error:", reason); // Output: Error: Error fetching data. (if success was false)
});