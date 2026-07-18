const cartInfo = [
  {
    21: {
      id: 21,
      products: [
        {
          id: 31,
          title: "Mornadi Velvet Bed",
          price: 40,
          quantity: 1,
          total: 40,
          discountPercentage: 17,
          discountedPrice: 33,
          thumbnail:
            "https://cdn.dummyjson.com/product-images/31/thumbnail.jpg",
        },
        {
          id: 13,
          title: "Fog Scent Xpressio Perfume",
          price: 13,
          quantity: 1,
          total: 13,
          discountPercentage: 8.14,
          discountedPrice: 12,
          thumbnail:
            "https://cdn.dummyjson.com/product-images/13/thumbnail.webp",
        },
        {
          id: 7,
          title: "Samsung Galaxy Book",
          price: 1499,
          quantity: 2,
          total: 2998,
          discountPercentage: 4.15,
          discountedPrice: 2874,
          thumbnail: "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",
        },
      ],
      total: 2998,
      discountedTotal: 2874,
      userId: 2,
      totalProducts: 1,
      totalQuantity: 2,
    },
  },
];

cartInfo.forEach((cart) => {
  Object.values(cart).forEach((cartDetails) => {
    console.log(cartDetails);
    const index = cartDetails.products.findIndex((item) => item.id === 7);
    console.log(index);
  });
});
