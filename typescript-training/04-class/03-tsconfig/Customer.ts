class Customer {
  private _firstname: string;
  private _lastname: string;

  constructor(firstname: string, lastname: string) {
    this._firstname = firstname;
    this._lastname = lastname;
  }

  public get lastname(): string {
    return this._lastname;
  }

  public set lastname(value: string) {
    this._lastname = value;
  }

  public get firstname(): string {
    return this._firstname;
  }

  public set firstname(value: string) {
    this._firstname = value;
  }
}

let myCustomer = new Customer("John", "Doe");

console.log(myCustomer.firstname); // Output: John
console.log(myCustomer.lastname); // Output: Doe
