import Shape from "./Shape";

export default class Circle extends Shape {
  constructor(
    private _radius: number,
    X: number,
    Y: number,
  ) {
    super(X, Y);
  }

  public get radius(): number {
    return this._radius;
  }

  public set radius(value: number) {
    this._radius = value;
  }

  getInfo(): string {
    return `${super.getInfo()}, Radius: ${this._radius}`;
  }
}
