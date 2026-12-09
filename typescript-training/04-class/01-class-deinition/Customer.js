class Customer {
    firstname;
    lastname;
    constructor(firstname, lastname) {
        this.firstname = firstname;
        this.lastname = lastname;
    }
}
let myCustomer = new Customer("John", "Doe");
console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
export {};
