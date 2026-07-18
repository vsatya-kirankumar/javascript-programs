const set1 = new Set([1,2,3,4,5,1,2,3]);
console.log(set1);

const arr1 = [...set1];
const arr2 = Array.from(set1);
const arr3 = new Array(...set1);

console.log(`arr1 ${arr1} ${typeof arr1}, arr2 ${arr2}, arr3 ${arr3}`);