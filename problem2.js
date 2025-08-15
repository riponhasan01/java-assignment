function  onlyCharacter( str ) {
          // You have to write your code here

          if( typeof str !== "string"){
            return  "Invalid" ;
          }

        let spaceRemove = str.replaceAll(" " , "");
        spaceRemove = spaceRemove.toUpperCase();
        return spaceRemove;
}

let result = onlyCharacter(11);
console.log(result);
