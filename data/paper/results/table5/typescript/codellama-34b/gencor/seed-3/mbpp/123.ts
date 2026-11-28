
function amicable_numbers_sum(limit: number): number {
  let sum = 0;
  for (let i = 1; i < limit; i++) {
    const divisors = [1];
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        divisors.push(j);
        divisors.push(i / j);
      }
    }
    const sumOfDivisors = divisors.reduce((a: number, b: number) => a + b, 0);
    if (sumOfDivisors - i > i && divisors.indexOf(sumOfDivisors - i) !== -1) {
      sum += i;
    }
  }
  return sum;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.
