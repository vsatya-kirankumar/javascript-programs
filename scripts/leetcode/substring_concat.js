function findSubstring(str, arr) {
  const allWords = function getPermutations(arr) {
    if (arr.length === 0) return [[]];
    const first = arr[0];
    const rest = arr.slice(1);
    const wordsWithoutFirst = getPermutations(rest);
    let allPermutations = [];

    wordsWithoutFirst.forEach((permutation) => {
      for (let i = 0; i <= permutation.length; i++) {
        const copy = [...permutation];
        copy.splice(i, 0, first);
        if (!allPermutations.includes(copy)) {
          allPermutations.push(copy);
        }
      }
    });

    return allPermutations;
  };
  let result = allWords(arr).map((p) => p.join(""));
  result = [...new Set(result)];
  console.log(result);

  const indexes = [];
  for (let word of result) {
    if (str.indexOf(word) !== -1) {
      indexes.push(str.indexOf(word));
    }
  }
  console.log(indexes);
  return indexes;
}

findSubstring("foobarfoobar", ["foo","bar"]);
