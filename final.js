function totalFine( fare ) {

          // You have to write your code here
          if (fare <=0 || typeof fare !== "number"){
            return "Invalid" ;
          }
          
          let serviceCharge = fare * 20/100 ;
          let additionalCharge = 30 ;
          let fine = fare + serviceCharge + additionalCharge ;
          return fine;
          
}




function  onlyCharacter( str ) {
          // You have to write your code here

          if( typeof str !== "string"){
            return  "Invalid" ;
          }

        let spaceRemove = str.replaceAll(" " , "");
        spaceRemove = spaceRemove.toUpperCase();
        return spaceRemove;
}




function  bestTeam( player1, player2 ) {
          // You have to write your code here
          if(typeof player1 !=="object" || typeof player2 !=="object"){
            return "Invalid"
          }

         if (  player1.foul + player1.cardY + player1.cardR == player2.foul + player2.cardY + player2.cardR){
            return "Tie" ;
        }
         if  (player1.foul + player1.cardY + player1.cardR > player2.foul + player2.cardY + player2.cardR || player1.foul + player1.cardY + player1.cardR < player2.foul + player2.cardY + player2.cardR){
            return player1.name || player2.name;
        }

}





function  isSame(arr1 , arr2 ) {
          // You have to write your code here
          if(Array.isArray(arr1) == false || Array.isArray(arr2) == false ){
            return "Invalid";
          }

      for ( let i = 0; i < arr1.length; i++ ){
        if (arr1[i] !== arr2[i]){
          return false ;
        }
      }
           if(arr1.length !== arr2.length){
            return false ;
           }
         
           return true ;
}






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