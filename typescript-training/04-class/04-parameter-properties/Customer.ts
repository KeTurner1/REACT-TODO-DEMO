class Customer {
  constructor(
    private _firstname: string,
    private _lastname: string,
  ) {}
  public get firstname(): string {
    return this._firstname;
  }
  public set firstname(value: string) {
    this._firstname = value;
  }
  public get lastname(): string {
    return this._lastname;
  }
  public set lastname(value: string) {
    this._lastname = value;
  }
}

let myCustomer = new Customer("John", "Doe");

console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
