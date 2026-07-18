const findMissingNumber = (arr) => {

    const n = arr.length + 1;
    const expectedSum = (n * (n+1))/2;

    let actualSum = 0;
    for (let i = 0; i < arr.length; i++) {
        actualSum += arr[i];
    }

    return expectedSum !== actualSum && expectedSum - actualSum;
};

const missingNum = [1,2,3,5,6,7];
console.log(findMissingNumber(missingNum));