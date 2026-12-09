let reviews: number[] = [5, 4.5, 5, 3.5, 4];

let total: number = 0;
for (let i = 0; i < reviews.length; i++) {
    total += reviews[i];
}

const average: number = total / reviews.length;

console.log(`The average review score is ${average}.`); 