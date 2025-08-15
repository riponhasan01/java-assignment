// function sumOfArray ( arry ){
//     let sum = 0; 
//     for (let num of arry){
//         sum = sum + num;
//     }
//     return sum ;
// }

// let result = sumOfArray( [2,5] );
// console.log(result);






// function sumArry ( arry ){
//     let sum = 0;
//     if (Array.isArray(arry) == false){
//         return "Invalid";
//     }
//     for (let num of arry){
//         if (typeof num !== 'number'){
//             return "Invalid"
//         }
//         sum = sum + num ;     
//     }
//     return sum;
// }

// let result = sumArry([3 , 5 ,  3 ]);
// console.log(result);





// function sumOfArray(arr){
//     let sum = 0 ;
//     for ( num of arr){
//         sum = sum + num;
//     }
//     return sum ;
// }

// let result = sumOfArray([2,3,8,5,45,74,78]);
// console.log(result);




function VowelCount (str){
    let count = 0;

   

    if (typeof str !== "string"){
        return "Invalid"
    }
     str = str.toLocaleLowerCase();

    for ( let i = 0 ; i < str.length; i++ ) 
        if (str[i] == 'a' || str[i] == 'e' || str[i] == 'i' ||str[i] == 'o' || str[i] == 'u'  ){
            count ++
        }
        return count;
}

let result = VowelCount( "Jhankar miA"  );
console.log(result);


