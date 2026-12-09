"use strict";
let reviews = [5, 4.5, 5, 3.5, 4];
let total = 0;
for (let i = 0; i < reviews.length; i++) {
    total += reviews[i];
}
const average = total / reviews.length;
console.log(`The average review score is ${average}.`);
