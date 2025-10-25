import Product from './product.js';

class ElectronicProduct extends Product {
    #warrantyPeriod;

    constructor(name = '', price = 0, inStock = true, warrantyPeriod = 12) {
        super(name, price, inStock);
        this.#warrantyPeriod = warrantyPeriod;
    }

    get warrantyPeriod() {
        return this.#warrantyPeriod;
    }

    set warrantyPeriod(value) {
        if (typeof value === 'number' && value > 0) {
            this.#warrantyPeriod = value;
        } else {
            console.error('Warranty period must be a positive number');
        }
    }

    show() {
        console.log(`Electronic Product: ${this.name}, Price: ${this.price}, In Stock: ${this.inStock}, Warranty: ${this.#warrantyPeriod} months`);
    }

    static clone(electronicProduct) {
        return new ElectronicProduct(
            electronicProduct.name,
            electronicProduct.price,
            electronicProduct.inStock,
            electronicProduct.warrantyPeriod
        );
    }
}

export default ElectronicProduct;
