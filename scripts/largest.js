const numbers = [10, 22, 55, 4, 66, 69, 78, 34];
const length = numbers.length;

let large1 = numbers[0];
let large2 = numbers[1];

for (let index = 0; index < length; index++) {
    const element = numbers[index];
    if(element > large1) {
        large2 = large1;
        large1 = element;
    }else if(element > large2 && large1 !== element) {
        large2 = element;
    }
}
console.log(large2);
