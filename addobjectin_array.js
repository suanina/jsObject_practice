// The push() method is used to add one or multiple elements to the end of an array. It returns the new length of the array formed. An object can be inserted by passing the object as a parameter to this method.

// let obj = { name: "GFG", age: 30 };
// let arr = ["Emma", "Sophia"];
// arr.push(obj);
// console.log(arr);

// [ 'Emma', 'Sophia', { name: 'GFG', age: 30 } ]

/*-----------------------------done by me-----------------------*/

const obj={
    name: "GFG",
    age:30
};
const arr=["Emma", "Sophia"];
console.log(obj, arr)
arr.push(obj);
console.log("after adding object in array:", arr)