/* function maxSlidingWindow(nums, k) {
  let newArr = [];

  for (let i = 0; i < nums.length+1 - k; i++) {
    const slicedArr = nums.slice(i, k+i);
    const maxVal = slicedArr.toSorted((a,b) => b - a)[0];
    newArr.push(maxVal);
  }

  return newArr;
} */

var maxSlidingWindow = function (nums, k) {
  const res = [];
  const deque = [];

  for (let right = 0; right < nums.length; right++) {
    while (deque.length && nums[deque[deque.length - 1]] < nums[right]) {
      deque.pop();
    }

    deque.push(right);

    const left = right - k + 1;
    console.log("left= ", left, "right= ", right, "deque= ",deque);
    if (deque[0] < left) {
      deque.shift();
    }

    if (right >= k - 1) {
      res.push(nums[deque[0]]);
      console.log("res= ", res);
    }
  }

  return res;
};

maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
