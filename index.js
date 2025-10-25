import ElectronicProduct from './electronicProduct.js';

const products = [
    new ElectronicProduct('Laptop', 1200, true, 24),
    new ElectronicProduct('Smartphone', 800, false, 12)
];

products.forEach((product, index) => {
    console.log(`Product ${index + 1}:`);
    product.show();
    console.log('---');
});
