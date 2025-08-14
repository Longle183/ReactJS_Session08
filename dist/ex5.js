"use strict";
function findNumber(arr) {
    return arr.find(el => el % 2 === 0);
}
console.log(findNumber([1, 3, 5, 8, 10]));
console.log(findNumber([1, 3, 5, 7]));
