import Shape from "./Shape";
import Circle from "./Circle";
import Rectangle from "./Rectangle";

let myShape: Shape = new Shape(10, 20);

let myCircle: Circle = new Circle(5, 15, 25);

let myRectangle: Rectangle = new Rectangle(30, 40, 50, 60);

let theShapes: Shape[] = [];

theShapes.push(myShape);
theShapes.push(myCircle);
theShapes.push(myRectangle);

for (let tempShape of theShapes) {
  console.log(tempShape.getInfo());
}
