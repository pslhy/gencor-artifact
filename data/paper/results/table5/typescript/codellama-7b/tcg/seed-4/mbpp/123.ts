function amicable_numbers_sum(limit: number): number {
  let sum: number = 0;
  for (let i = 1; i <= limit; i++) {
    let d1: number = i;
    let d2: number = amicable_numbers_sum(i);
    if (d1 === d2) {
      sum += i;
    }
  }
  return sum;
}

function amicable_number_sum(n: number): number {
  let sum: number = 0;
  for (let i = 1; i <= Math.sqrt(n); i++) {
    let d: number = Math.floor(n / i);
    if (i * d === n && d > i) {
      sum += d;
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