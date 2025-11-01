// How to add Key-Value pair to a JavaScript Object?


//-----------------approach 1 using dot notation-------------------

// const obj = { Organisation: "GFG" };
// obj.field = "CS";
// console.log(obj); 

// output----{ Organisation: 'GFG', field: 'CS' }

//-----------------approach 2 using bracket notation-------------------

// const obj = { Organisation: "GFG" };
// const a = "fid";
// const Year = "ye";
// const lang = "lag";
// obj[a] = "CS";
// obj[Year] = "2023";
// obj[lang] = "English";

// console.log(obj);


//-----------------approach 3 Using Object.assign() Method-------------------

// const obj = { 
//  Organisation: "GFG" 
// };
// Object.assign(obj, { field: "CS" });
// console.log(obj); 

//-----------------approach 4 Using variable as key-------------------

let obj = {};
let keyName = "city";
obj[keyName] = "New York";
console.log(obj);