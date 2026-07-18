function insertionSort(array) {
  let n = array.length;

  for (let i = 0; i < n; i++) {
    let currentValue = array[i];
    let j = i - 1;
		console.log("currentValue= ",currentValue, "j= ",j);

    while (j >= 0 && array[j] > currentValue) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = currentValue;
  }
}

let arrayElements = [5, 3, 1, 17, 2, 4];
insertionSort(arrayElements);
console.log("sorted elements= ", arrayElements);
