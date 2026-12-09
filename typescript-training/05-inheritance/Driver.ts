import Shape from "./Shape";
import Circle from "./Circle";
import Rectangle from "./Rectangle";

let myShape: Shape = new Shape(10, 20);
console.log(myShape.getInfo());

let myCircle: Circle = new Circle(5, 15, 25);
console.log(myCircle.getInfo());

let myRectangle: Rectangle = new Rectangle(30, 40, 50, 60);
console.log(myRectangle.getInfo());
