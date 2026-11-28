function sum(a: number, b: number): number {
  if (a === 0 || b === 0) {
    throw new Error("Invalid input");
  }
  let sumDivisors: number = 0;
  for (let i = 1; i <= Math.min(a, b); i++) {
    if (a % i === 0 && b % i === 0) {
      sumDivisors += i;
    }
  }
  return sumDivisors;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of common divisors of two given numbers.