"use strict";
function findEl(arr, value) {
    return arr.find(el => el === value);
}
console.log(findEl([1, 2, 3, 4], 3));
console.log(findEl([1, 2, 3, 4], 5));
console.log(findEl(["a", "b", "c"], "b"));
console.log(findEl(["a", "b", "c"], "x"));
