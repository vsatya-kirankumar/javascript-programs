function topKFrequent(nums, k) {
  const numCount = new Map();

  for (let num of nums) {
    numCount.set(num, (numCount.get(num) || 0) + 1);
  }
  console.log([...numCount.entries()]);

  const topKKeys = [...numCount.entries()].sort((a,b) => b[1] - a[1]).slice(0,k).map(([key]) => key);

  /* const buckets = Array(nums.length + 1)
    .fill(null)
    .map(() => []);

  for (const [num, freq] of numCount) {
    buckets[freq].push(num);
  }

  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    for (const num of buckets[i]) {
      result.push(num);

      if (result.length === k) {
        return result;
      }
    }
  }

  return result; */
  return topKKeys;
}

console.log(
  topKFrequent([1,2,1,2,1,2,3,1,3,2], 2),
);
