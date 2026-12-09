"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Shape_1 = __importDefault(require("./Shape"));
const Circle_1 = __importDefault(require("./Circle"));
const Rectangle_1 = __importDefault(require("./Rectangle"));
let myShape = new Shape_1.default(10, 20);
console.log(myShape.getInfo());
let myCircle = new Circle_1.default(5, 15, 25);
console.log(myCircle.getInfo());
let myRectangle = new Rectangle_1.default(30, 40, 50, 60);
console.log(myRectangle.getInfo());
