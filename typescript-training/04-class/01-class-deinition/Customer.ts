class Customer {
  private _firstname: string;
  private _lastname: string;

  constructor(firstname: string, lastname: string) {
    this._firstname = firstname;
    this._lastname = lastname;
  }
}

let myCustomer = new Customer("John", "Doe");

console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
