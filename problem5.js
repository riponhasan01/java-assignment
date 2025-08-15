
function  resultReport( marks ) {
          // You have to write your code here
          if(Array.isArray(marks) == false ){
            return " Invalid "
          }



     let total = 0;
     let passSubject = 0;
     let failSubject = 0;

     for ( let mark of marks){
        total = total + mark ;
        if ( mark >= 40) {
            passSubject ++ ;
        }
            else{
                failSubject ++ ;
            }
     }
      let avarage = Math.round(total / marks.length);

      return{
        finalScore :  avarage ,
        pass: passSubject,
        fail: failSubject

      };
     
}
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));




