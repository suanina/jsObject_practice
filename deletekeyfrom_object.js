// The delete operator removes a specified key-value pair from a JavaScript object. It directly deletes the property and its value from the object, modifying the original object. This method is simple and commonly used when you need to remove properties dynamically.

const details={
    name:"sunaina",
    age:26,
    rollno:23
};
console.log("original data :",  details)
delete details.age
console.log('The data after delete:', details)