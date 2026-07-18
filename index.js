const array = [-3,-2,-1,0,31,1,2,3,4,5,6,7,8,9,10,11,12,13]

const isPrime = (num) => {

	for (let i = 2; num > i; i++) {
		console.log("Inside for, num= " + num+ ", i= "+ i);
		if (num % i == 0) {
			// console.log("num= "+ num + ", i= "+ i);
			return false;
		}
	}

	return num > 1;
};

console.log(array.filter(isPrime));