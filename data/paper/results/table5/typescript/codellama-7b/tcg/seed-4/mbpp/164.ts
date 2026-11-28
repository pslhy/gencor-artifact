function are_equivalent(num1: number, num2: number): boolean {
  const divisors1 = new Set<number>();
  for (let i = 1; i <= num1; i++) {
    if (num1 % i === 0) {
      divisors1.add(i);
    }
  }
  const divisors2 = new Set<number>();
  for (let i = 1; i <= num2; i++) {
    if (num2 % i === 0) {
      divisors2.add(i);
    }
  }
  return Array.from(divisors1.values()).reduce(
    (a: number, b: number) => a + b,
    0
  ) === Array.from(divisors2.values()).reduce(
    (a: number, b: number) => a + b,
    0
  );
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.