// A for..in loop iterates over all enumerable properties of an object, including inherited ones. Use hasOwnProperty() to filter only the object’s own properties, and access each value using the key.




function haerty(){
    let exampleObj = {
        book: "Sherlock Holmes",
        author: "Arthur Conan Doyle",
        genre: "Mystery"
    	};
      for( key in exampleObj){
      	if(exampleObj.hasOwnProperty(key)){
		value=exampleObj[key];
          console.log(key,value);
        }
      }
    }

haerty()