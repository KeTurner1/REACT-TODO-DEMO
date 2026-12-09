"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shape = void 0;
class Shape {
    _X;
    _Y;
    constructor(_X, _Y) {
        this._X = _X;
        this._Y = _Y;
    }
    get X() {
        return this._X;
    }
    set X(value) {
        this._X = value;
    }
    get Y() {
        return this._Y;
    }
    set Y(value) {
        this._Y = value;
    }
    getInfo() {
        return `X: ${this._X}, Y: ${this._Y}`;
    }
}
exports.Shape = Shape;
