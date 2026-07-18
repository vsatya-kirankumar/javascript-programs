const reverseString = (str) => {
    let reversedStr = '';
    const strLength = str.length;

    for(let i= strLength - 1; i >= 0; i--) {
        reversedStr += str[i];
    }

    return reversedStr;
}

const str1 = reverseString("KiranKumar");
// console.log(str1);

const str = "Manasa Lalasa";
const newStr = str.split("").reverse().join("");
console.log(newStr);