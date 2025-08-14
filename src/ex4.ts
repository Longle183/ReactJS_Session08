function changeObj<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const obj1 = { name: "Trang", age: 20 };
const obj2 = { email: "abc@gmail.com", phone: "0123456789" };

const newObj = changeObj(obj1, obj2);
console.log(newObj);