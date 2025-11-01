// Rename Object Key in JavaScript

// obj['New key'] = obj['old key'];

let sun={
    name:"sunaina",
    age:28
};
console.log(sun)
sun['address']=sun['age'];
delete sun['age']
console.log("after key rename:", sun)



