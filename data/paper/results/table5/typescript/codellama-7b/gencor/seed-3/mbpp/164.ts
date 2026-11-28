
function are_equivalent(num1: number, num2: number): boolean {
  if(num1 === num2) {
    return true;
  }

  const divisors1 = new Set(
    Array.from(Array(num1 + 1).keys())
      .filter((i) => num1 % i === 0)
  );

  const divisors2 = new Set(
    Array.from(Array(num2 + 1).keys())
      .filter((i) => num2 % i === 0)
  );

  return Array.from(divisors1).reduce(
    (sum1: number, i: number) => sum1 + i,
    0
  ) === Array.from(divisors2).reduce(
    (sum2: number, j: number) => sum2 + j,
    0
  );
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
