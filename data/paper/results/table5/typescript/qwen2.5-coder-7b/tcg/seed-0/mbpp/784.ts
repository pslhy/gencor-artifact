function mul_even_odd(list1: number[]): number { 
  let even_found = false;
  let odd_found = false;
  let product = 1;
  
  for (let num of list1) {
    if (num % 2 === 0 && !even_found) {
      product *= num;
      even_found = true;
    } else if (num % 2 !== 0 && !odd_found) {
      product *= num;
      odd_found = true;
    }
    if (even_found && odd_found) {
      break;
    }
  }
  
  return product;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the product of first even and odd number of a given array.