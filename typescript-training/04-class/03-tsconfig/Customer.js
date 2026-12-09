"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    _firstname;
    _lastname;
    constructor(firstname, lastname) {
        this._firstname = firstname;
        this._lastname = lastname;
    }
    get lastname() {
        return this._lastname;
    }
    set lastname(value) {
        this._lastname = value;
    }
    get firstname() {
        return this._firstname;
    }
    set firstname(value) {
        this._firstname = value;
    }
}
let myCustomer = new Customer("John", "Doe");
console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
//# sourceMappingURL=Customer.js.map