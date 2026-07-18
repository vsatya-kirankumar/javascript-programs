// Find the common numbers from both arrays

let arr1 = [4,2,3,1,6];
let arr2 = [6,7,3,8,4];

let commonvals = [];
arr1.forEach(val => {
    if(arr2.includes(val)) {
        commonvals.push(val);
    }
});

console.log(commonvals);

// Find the 2nd smallest and 2nd largest element in an array
function findSecondLargestAndSmallest(arr) {
    let uniqueArr = [...new Set(arr)]; // To remove duplicate values from array

    if(uniqueArr < 2) return;

    // Sort the array
    uniqueArr.sort((a,b) => a - b);

    const secondSmallest = uniqueArr[1];
    const secondLargest = uniqueArr[uniqueArr.length - 2];

    console.log(`second largest: ${secondLargest}, second smallest: ${secondSmallest}`);
}

const numbers = [95, 31, 38, 24, 43, 15, 69, 7];
findSecondLargestAndSmallest(numbers);

// Sort array
let x = [20,1,3].sort();
console.log(x);
x = [20,1,3].sort((a,b) => a - b);
console.log("new order", x);
// The output will be [1,20,3] because, By default, JavaScript's Array.prototype.sort() converts elements to strings and then compares their UTF-16 character codes.
// So, [20, 1, 3].map(String) ➞ ["20", "1", "3"]
/* Now "1" comes before "20" and "3" because:

"1" is first

"20" comes before "3" because "2" < "3" when comparing the first characters 

How to fix it (Sort as numbers)
[20,1,3].sort((a,b) => a - b)

*/