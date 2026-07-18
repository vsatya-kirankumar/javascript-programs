const fs = require('fs');
const fileName = './dataFile.json';
const file = require(fileName);

console.log(JSON.stringify(file, null, 2));

const arrayLength = file.length;
const name = 'Layer 130 Group';
const index = file.findIndex((obj) => obj.name === name);
console.log("index = " + index);

if (index === -1) {
	return;
}

// make new object of index
const updatedObj = {
	...file[index],
	visibilityOrder: 1
};

// make the final new array of objects using updated object
const newFileObj = [
	...file.slice(0,index),
	updatedObj,
	...file.slice(index+1)
];
console.log("Updated file " + JSON.stringify(newFileObj, null, 2));

fs.writeFile(fileName, JSON.stringify(newFileObj, null, 2), function writeJSON(err) {
	if(err){
		return console.log(err);
	}
	console.log('write to ' + newFileObj);
});