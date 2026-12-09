"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Shape_1 = __importDefault(require("./Shape"));
class Circle extends Shape_1.default {
    _radius;
    constructor(_radius, X, Y) {
        super(X, Y);
        this._radius = _radius;
    }
    get radius() {
        return this._radius;
    }
    set radius(value) {
        this._radius = value;
    }
    getInfo() {
        return `${super.getInfo()}, Radius: ${this._radius}`;
    }
}
exports.default = Circle;
