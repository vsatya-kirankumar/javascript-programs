// arr = [[11, 2, 4], [4, 5, 6], [10, 8, -12]]
 // 11 + 5 + -12 = 4
 // 4 + 5 + 10 = 19
 // o/p 4 - 19 = 15 // return absolute value

function diagonalDifference(arr) {

  let sum = 0;
  arr.flatMap((currentValue, index, arr) => {
    console.log("currentValue=", currentValue[index], "Index=", index, "last element=", currentValue[currentValue.length - 1 - index]);
    sum += currentValue[index] - currentValue[currentValue.length - 1 - index];
    console.log("Sum=", sum);
  });
  console.log("Sum=", sum);
  return Math.abs(sum);
}

diagonalDifference([[11, 2, 4], [4, 5, 6], [10, 8, -12]]);