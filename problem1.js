function totalFine( fare ) {

          // You have to write your code here
          if (fare <=0 || typeof fare !== "number"){
            return "Invalid"
          }
          
          let serviceCharge = fare * 20/100 ;
          let additionalCharge = 30 ;
          let fine = fare + serviceCharge + additionalCharge ;
          return fine;
          
}
let result = totalFine("65");
console.log(result);


