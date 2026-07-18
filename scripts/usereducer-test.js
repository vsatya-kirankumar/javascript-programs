const data = [
    {
      Id: 100,
      Name: 'Swathi',
      Salary: '98000',
      Location: 'Bangalore'
    },
    {
      Id: 101,
      Name: 'Abhinav',
      Location: 'Bangalore',
      Salary: 12345
    },
    {
      Id: 102,
      Name: 'Abhishek',
      Location: 'Chennai',
      Salary: 23456
    },
    {
      Id: 103,
      Name: 'Ajay',
      Location: 'Bangalore',
      Salary: 34567
    },
    {
      Id: 104,
      Name: 'Kiran',
      Location: 'Bangalore',
      Salary: 12345
    },
    {
      Id: 105,
      Name: 'Swathi',
      Location: 'Chennai',
      Salary: 23456
    },
    {
      Id: 106,
      Name: 'Siva',
      Location: 'Bangalore',
      Salary: 34567
    },
    {
      Id: 107,
      Name: 'Sekhar',
      Location: 'Chennai',
      Salary: 63456
    },
    {
      Id: 108,
      Name: 'Manjunath',
      Location: 'Bangalore',
      Salary: 93467
    },
    {
      Id: 109,
      Name: 'Srinivas',
      Location: 'Hyderabad',
      Salary: 913467
    },
    {
      Id: 101,
      Name: 'Abhinav',
      Location: 'Bangalore',
      Salary: 12345
    },
    {
      Id: 102,
      Name: 'Abhishek',
      Location: 'Chennai',
      Salary: 23456
    },
    {
      Id: 103,
      Name: 'Ajay',
      Location: 'Bangalore',
      Salary: 34567
    },
    {
      Id: 104,
      Name: 'Kiran',
      Location: 'Bangalore',
      Salary: 12345
    },
    {
      Id: 105,
      Name: 'Swathi',
      Location: 'Chennai',
      Salary: 23456
    },
    {
      Id: 106,
      Name: 'Siva',
      Location: 'Bangalore',
      Salary: 34567
    },
    {
      Id: 107,
      Name: 'Sekhar',
      Location: 'Chennai',
      Salary: 63456
    },
    {
      Id: 108,
      Name: 'Manjunath',
      Location: 'Bangalore',
      Salary: 93467
    },
    {
      Id: 109,
      Name: 'Srinivas',
      Location: 'Hyderabad',
      Salary: 913467
    }
  ];

  const tempArr = [106,107];
  const uniqueData = data.reduce((accumulator, currentObj) => {
    if(!accumulator.find((item) => tempArr.find(ele => ele === currentObj.Id))) {
        accumulator.push(currentObj);
    }

    return accumulator;
  }, []);
  
  console.log("uniqueData=", uniqueData);