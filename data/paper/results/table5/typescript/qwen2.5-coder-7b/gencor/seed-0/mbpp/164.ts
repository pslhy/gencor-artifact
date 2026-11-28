
function are_equivalent(num1: number, num2: number): boolean {;
  return (
    Array.from({ length: num1 }, (_v: undefined, i: number) => i + 1)
      .filter(i => num1 % i === 0)
      .reduce((acc: number, i: number) => acc + i, 0) ===
    Array.from({ length: num2 }, (_v: undefined, i: number) => i + 1)
      .filter(i => num2 % i === 0)
      .reduce((acc: number, i: number) => acc + i, 0)
  );
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
