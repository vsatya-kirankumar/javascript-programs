const products = [
  {
      "Id": 101,
      "Name": "Abhinav",
      "Location": "Bangalore",
      "Salary": 12345
  },
  {
      "Id": 102,
      "Name": "Abhishek",
      "Location": "Chennai",
      "Salary": 23456
  },
  {
      "Id": 103,
      "Name": "Ajay",
      "Location": "Bangalore",
      "Salary": 34567
  },
  {
      "Id": 104,
      "Name": "Kiran",
      "Location": "Bangalore",
      "Salary": 12345
  },
  {
      "Id": 105,
      "Name": "Swathi",
      "Location": "Chennai",
      "Salary": 23456
  },
  {
      "Id": 106,
      "Name": "Siva",
      "Location": "Bangalore",
      "Salary": 34567
  },
  {
      "Id": 107,
      "Name": "Sekhar",
      "Location": "Chennai",
      "Salary": 63456
  },
  {
      "Id": 108,
      "Name": "Manjunath",
      "Location": "Bangalore",
      "Salary": 93467
  },
  {
      "Id": 109,
      "Name": "Srinivas",
      "Location": "Hyderabad",
      "Salary": 913467
  }
];

const newproducts = products.filter((product) => product.Id !== 107);
console.log(newproducts);