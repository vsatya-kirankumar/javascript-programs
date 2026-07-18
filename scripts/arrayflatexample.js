let key = 21;

let respObj = {
  id: 21,
  products: [
    {
      id: 2,
      title: "iPhone X",
      price: 899,
      quantity: 1,
      total: 899,
      discountPercentage: 17.94,
      discountedPrice: 738,
      thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
    },
  ],
  total: 899,
  discountedTotal: 738,
  userId: 1,
  totalProducts: 1,
  totalQuantity: 1,
};

respObj = {
  [respObj.id]: respObj,
};

const objData = [
  {
    21: {
      id: 21,
      products: [
        {
          id: 4,
          title: "OPPOF19",
          price: 280,
          quantity: 1,
          total: 280,
          discountPercentage: 17.91,
          discountedPrice: 230,
          thumbnail: "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg",
        },
      ],
      total: 280,
      discountedTotal: 230,
      userId: 1,
      totalProducts: 1,
      totalQuantity: 1,
    },
  },
];

objData.forEach((obj, index, array) => {
  console.log("respObj= ", JSON.stringify(respObj));
  console.log("obj= ", JSON.stringify(obj));
  const objKey = Object.keys(respObj);
  console.log("id= ", respObj[objKey].products[0].id);

  if (obj[objKey]) {
    let products = [...obj[objKey].products];
    console.log("existing products= ", products);
    // Verify if product is already exists
    const index = products.findIndex(
      (product) => product.id === respObj[objKey].products[0].id
    );
    console.log("index= ", index);
    if (index >= 0) {
      products.splice(index, 1, ...respObj[objKey].products);
    } else {
      products.push(...respObj[objKey].products);
    }

    const updatedObject = {
      ...obj,
      [objKey]: {
        ...obj[respObj.id],
        products,
      },
    };
    console.log("new obj= ", JSON.stringify(updatedObject, null, 2));
  }
});
