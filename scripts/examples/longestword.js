const sentense = "The quickkkk brown fox jumped over the lazy dog";

function findLongestSentense(sentense) {
  let arrSentense = sentense.split(" ");
  let str = "";

  for (let i = 0; i < arrSentense.length; i++) {
    if (str.length < arrSentense[i].length) {
      str = arrSentense[i];
    }
  }
  return str;
}

console.log(findLongestSentense(sentense));
