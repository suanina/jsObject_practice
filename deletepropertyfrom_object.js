// The basic method to remove a property from a JavaScript object is by using the delete operator. This operator removes the property from the object and returns true if the operation is successful.

// delete object.propertyName;

//done by me----------------------------------------------

const obj={
    name:"sunaina",
    rollno:20,
    address:"delhi"
};
console.log(obj)
delete obj.address
console.log("after delete property from obj:", obj)