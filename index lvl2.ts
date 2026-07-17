interface Product {
    id: number;
    name: string;
    price: number;
}

function fetchProductFromDb(productId: number): Promise<Product> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockProduct: Product = {
                id: productId,
                name: "Mechanical Keyboard",
                price: 120
            };
            resolve(mockProduct);
        }, 2000);
    });
}


async function main()   {
    console.log("Fetching product...");
    const product = await fetchProductFromDb(101);

    console.log(`Success! Found Product: ${product.name} ($${product.price})`);
}

main();