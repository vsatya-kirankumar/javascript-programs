let randomValue = {name: "Kiran"};
randomValue = 23;
console.log(typeof randomValue);

if(!typeof randomValue === "string") {
    console.log("It's not a string!");
}else {
    console.log("It's a string!");
}

const sum = eval('10*10+5');
console.log("sum= ",sum);

let arr = [1,2,"hello","Kiran",null,"",true, false];

let result = arr.filter(Boolean)
console.log("result= ", result);

const numbers = [1,2,3,4,5];

numbers.slice(0,1);
numbers.splice(0,4);
numbers.unshift(6);
console.log(numbers);

let str = "hello";
let newstr = "";
let ovels = ['a','e','i','o','u'];

for(let i=0; i < str.length; i++) {
    if(ovels.includes(str[i])) {

    }else {
        newstr = newstr.concat(str[i]);
    }
}

console.log("newstr= ",newstr);

// Remove duplicates
function removeDuplicates(word) {
    if (word.length === 1) return word;
    const helloworld = "Hello world";

    let newword = "";
    for(let i=0; i < word.length; i++) {
        
    }
}

removeDuplicates("Hello world");

// Capitalize first letter
function capitalizeWords(word) {
    const capitalize = word.charAt(0).toUpperCase() + word.slice(1);

    return capitalize;
}

const str1 = capitalizeWords("hello world");
console.log(str1);