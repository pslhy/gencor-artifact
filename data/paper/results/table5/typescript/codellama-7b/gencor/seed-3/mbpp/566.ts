
function sum_digits(n: number): number {
  if(n < 10) {
    return n;
  }
  const digits: number[] = n.toString().split('').map((digit: string) => parseInt(digit));
  let sum: number = 0;
  for(let i = 0; i < digits.length; i++) {
    sum += digits[i];
  }
  return sum;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get the sum of the digits of a non-negative integer.
