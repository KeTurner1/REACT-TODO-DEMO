import { Shape } from "./Shape";

export class Circle extends Shape {
  calculateArea(): number {
    return Math.PI * Math.pow(this._radius, 2);
  }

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
