
function digit_distance_nums(n1: number, n2: number): number {
  let sum: number = 0;
  let digits: string = (n1 + "").split("").join(" ");
  digits.split("").map(function(digit) {
    return +digit;
  }).forEach(function(digit) {
    const diff: number = +digit - +digit;
    if (diff != 0) {
      return sum += diff.toString.length - 1
   		   ? +digit.toString().charAt(0) - +digit.toString().charAt(digit.toString.length - 1)
      		 : +digit.toString
   			 + digit.toString.length
   		 	  	? +digit.toString().charAt(digit.toString.length - 1) - +digit.toString().charAt(digit.toString.length - 1)
      		: 
   			 		
   			 			
   			 			 	
   	  						
           								
   				    			 				
   													
          
     															  
   
      
   														   							  				
     
   		
 	
     (
    	  
       (
         
          (
            "${

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the per-digit difference between two integers.
