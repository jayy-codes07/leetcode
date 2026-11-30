/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function (n, discount, products, prices) {
    this.n = n
    this.discount = discount
    this.count = 0
    this.pricemap = new Map()
    for (let i = 0; i < products.length; i++) {
        this.pricemap.set(products[i], prices[i])
    }
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function (product, amount) {
    this.count++
    let subTotal = 0
    for (let j = 0; j < product.length; j++) {
        subTotal += amount[j] * this.pricemap.get(product[j])
    }
    if (this.count % this.n === 0) {
        subTotal = subTotal * (100 - this.discount) / 100
    }
    return subTotal
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
