// write the output for below
console.log(true + 1); // true will be converted to 1 and  o/p will be - 1 + 1 = 2
console.log(true + "1"); // here true will be converted to string "true" and will concate with 1. So, o/p will be - true1
console.log("****************************");
// capgemini
console.log(+true);
console.log(+false);
console.log(+"123");
console.log(+null);
console.log(+"");
console.log("****************************");
let x = 5;
x = ++x;
y = x;
console.log(x);
console.log(y);
console.log("****************************");
var x1 = 10;
{
    var x1 = 20;
    console.log("x1= ",x1);
}
console.log("x1= ",x1);
console.log("****************************");
var x2 = 10;
function getVal() {
    var x2 = 20;
    console.log("inside x2= ",x2);
}
getVal();
console.log("outside x2= ",x2);

// Comparison of different types
// When comparing values of different types, JavaScript converts the values to numbers.

console.log('2' > '1');
console.log('01' == 1);

let a = 0;
let b = "0";
console.log("a= ",Boolean(a));
console.log("b= ",Boolean(b));

console.log("2" > "212");
console.log("apple" > "pineapple");
console.log("undefined == null: ", undefined == null);
console.log("undefined === null: ", undefined === null);

let num=0;
console.log("num= ", num++);
console.log("num= ", ++num);
console.log("num= ", num);

let nums = [1,2,3,4];
delete nums[2];
console.log("nums= ",nums);

console.log(data());
var data = () => {
    return "1";
};