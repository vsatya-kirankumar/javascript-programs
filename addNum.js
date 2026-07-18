const add = (...nums) => {
    const length = nums.length;
    let sum = 0;
    for(let i=0; i < length; i++) {
        sum += nums[i];
    }

    return sum;
}

const nums = [1,2,3,4,5];
console.log(add(...nums));