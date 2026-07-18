const fetchFakeResponse = async () => {
    const baseUrl = "https://fakestoreapi.com/products";
    const allProducts = await fetch(baseUrl);
    const productsResp = await allProducts.json();

    // console.log("productsResp= ", productsResp);

    const productsData = productsResp.map(async (product) => {
        const productData = await fetch(product.image);
        return productData.arrayBuffer();
    });

    console.log("productsData= ", await Promise.all(productsData));
};

fetchFakeResponse();
console.log("*********************************");
setTimeout(() => {
    console.log("Timeout 1");
},0);

Promise.resolve().then(() => {
    console.log('Promise 1');
});

setTimeout(() => {
    console.log("Timeout 2");
},0);

Promise.resolve().then(() => {
    console.log('Promise 2');
});