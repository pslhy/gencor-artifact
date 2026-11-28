function amicable_numbers_sum(limit: number): number {
  let sum = 0;
  for (let i = 1; i <= limit; i++) {
    const d1 = i.toString().split('').map(Number).reduce((a: number, b: number) => a + b, 0);
    const d2 = d1.toString().split('').map(Number).reduce((a: number, b: number) => a + b, 0);
    if (d1 !== i && d2 !== i && d1 + d2 === i * 2) {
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