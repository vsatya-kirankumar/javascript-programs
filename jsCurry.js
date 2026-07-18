const sumCurryVersion = (a) => {
	return function(b) {
		return a+b;
	}
}

// console.log(sumCurryVersion(10)(40));

// Another example
const originalAmountOfProduct = (originalAmount) => {
	console.log("originalAmount= ",originalAmount);
	return function(coupon) {
		console.log("coupon= ",coupon);
		const discountAmount = originalAmount * coupon/100;
		const totalAmountAfterDiscount = originalAmount - discountAmount;
		return totalAmountAfterDiscount;
	}
};

const calculatedDiscountAmount = originalAmountOfProduct(500);
// console.log(calculatedDiscountAmount);
console.log(calculatedDiscountAmount(10));

console.log(calculatedDiscountAmount(40));