"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Customer_1 = require("./Customer");
let myCustomer = new Customer_1.Customer("John", "Doe");
console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
