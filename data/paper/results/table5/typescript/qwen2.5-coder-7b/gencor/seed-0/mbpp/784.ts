
function mul_even_odd(list1: number[]): number { 
  let even_found = false;
  let odd_found = false;
  let first_even = 0;
  let first_odd = 0;

  for (let number of list1) {
    if (number % 2 === 0 && !even_found) {
      first_even = number;
      even_found = true;
    } else if (number % 2 !== 0 && !odd_found) {
      first_odd = number;
      odd_found = true;
    }
    if (even_found && odd_found) {
      break;
    }
  }

  if (even_found && odd_found) {
    return first_even * first_odd;
  } else {
    return 0;
  }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the product of first even and odd number of a given array.
