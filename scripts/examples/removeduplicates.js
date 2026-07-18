function removeDuplicates(nums) {
  let k = 0;

  for (let num of nums) {
    console.log("k= ", k , "num= ", num, ":", nums[k-1]);
    if (k === 0 || num !== nums[k - 1]) {
      nums[k] = num;
      k++;
    }
  }
  return k;
}

removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]);
