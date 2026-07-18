const numArr = [1, 2, 3, 4, 5];

Array.prototype.myMap = function (cb) {
  let res = [];

  this.forEach(function (e, i) {
    const newElement = cb(e, i);
    console.log(e, i, newElement);
    res.push(newElement);
  });

  return res;
};

const newArray = numArr.myMap(function (e, i) {
  return e * i;
});

console.log(newArray);
