function findEl<T>(arr: T[], value: T): T | undefined{
    return arr.find(el => el === value);
}

console.log(findEl([1, 2, 3, 4], 3)); 
console.log(findEl([1, 2, 3, 4], 5)); 

console.log(findEl(["a", "b", "c"], "b"));
console.log(findEl(["a", "b", "c"], "x"));