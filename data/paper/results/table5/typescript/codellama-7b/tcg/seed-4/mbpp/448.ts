function cal_sum(n: number): number {
  if (n == 1) {
    return 2;
  }
  return cal_sum(n - 1) + 1;
}

function get_perrin_sum(n: number): number {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    sum += cal_sum(i);
  }
  return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate the sum of perrin numbers.