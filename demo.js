const objData = {
  21: {
    id: 21,
    products: [
      {
        id: 4,
        title: "OPPOF19",
        price: 280,
        quantity: 2,
        total: 560,
        discountPercentage: 17.91,
        discountedPrice: 460,
        thumbnail: "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg",
      },
      {
        id: 2,
        title: "iPhone X",
        price: 899,
        quantity: 2,
        total: 1798,
        discountPercentage: 17.94,
        discountedPrice: 1475,
        thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
      },
    ],
    total: 1798,
    discountedTotal: 1475,
    userId: 1,
    totalProducts: 1,
    totalQuantity: 2,
  },
};

const getTotalPrice = (productsArr) => {
  return productsArr.reduce((acc, obj, index) => {
    console.log("index= ", index);
    return {
      totalPrice: acc?.totalPrice + obj.total,
      totalQuantity: acc?.totalQuantity + obj.quantity,
      discountedTotal: acc?.discountedTotal + obj.discountedPrice,
      totalProducts: acc?.totalProducts + (index === 0 ? 1 : index)
    }
  }, {totalPrice: 0, totalQuantity: 0, discountedTotal: 0, totalProducts: 0});
};

const updatedObject = getTotalPrice(objData[21].products);
console.log("updatedObject= ",updatedObject);