class Product {
    #name;
    #price;
    #inStock;

    constructor(name = '', price = 0, inStock = true) {
        this.#name = name;
        this.#price = price;
        this.#inStock = inStock;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        if (typeof value === 'string') {
            this.#name = value;
        } else {
            console.error('Name must be a string');
        }
    }

    get price() {
        return this.#price;
    }

    set price(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#price = value;
        } else {
            console.error('Price must be a non-negative number');
        }
    }

    get inStock() {
        return this.#inStock;
    }

    set inStock(value) {
        if (typeof value === 'boolean') {
            this.#inStock = value;
        } else {
            console.error('InStock must be a boolean');
        }
    }

    show() {
        console.log(`Product: ${this.#name}, Price: ${this.#price}, In Stock: ${this.#inStock}`);
    }

    delete() {
        delete this.#name;
        delete this.#price;
        delete this.#inStock;
    }

    copy() {
        return this;
    }

    #applyDiscount(discountPercent) {
        if (discountPercent > 0 && discountPercent <= 100) {
            this.#price = this.#price * (1 - discountPercent / 100);
            console.log(`Applied ${discountPercent}% discount. New price: ${this.#price}`);
        } else {
            console.error('Discount must be between 1 and 100');
        }
    }

    static clone(product) {
        return new Product(product.name, product.price, product.inStock);
    }
}

export default Product;
