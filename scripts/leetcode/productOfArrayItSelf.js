function productExceptSelf(nums) {
  const n = nums.length;
  const answer = new Array(n).fill(1);

  for (let i = 0; i < n; i++) {
    function calculate(i, prefix) {
      if (i === n) {
        return 1;
      }

      const currentNum = nums[i];
      const suffix = calculate(i + 1, prefix * currentNum);
      answer[i] = prefix * suffix;
      return suffix * currentNum;
    }

    calculate(0, 1);
    return answer;
  }
}

console.log(productExceptSelf([1, 2, 3, 4]));
