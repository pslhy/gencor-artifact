function are_equivalent(num1: number, num2: number): boolean {
  if(num1 === num2) {
    return true;
  }

  const divisors1 = new Set(Array(Math.floor(num1 / 2) + 1).fill(null).map((_, i) => i + 1).filter(i => num1 % i === 0));
  const divisors2 = new Set(Array(Math.floor(num2 / 2) + 1).fill(null).map((_, i) => i + 1).filter(i => num2 % i === 0));

  return Array.from(divisors1.values()).reduce((a: number, b: number) => a + b, 0) === Array.from(divisors2.values()).reduce((a: number, b: number) => a + b, 0);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.