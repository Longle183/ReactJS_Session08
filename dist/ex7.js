"use strict";
function flatten(arr) {
    return arr.reduce((flat, subArr) => [...flat, ...subArr], []);
}
console.log(flatten([[1, 2], [3, 4], [5, 6]]));
console.log(flatten([['apple', 'banana'], ['cherry'], ['red', 'orange']]));
