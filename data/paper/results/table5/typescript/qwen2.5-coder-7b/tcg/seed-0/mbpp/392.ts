function get_max_sum(n: number): number {;
  let memo: number[] = new Array(n+1).fill(0);
  memo[0] = 0;
  memo[1] = 1;

  function maxSum(n1: number): number {
    if (memo[n1] !== 0) {
      return memo[n1];
    }
    memo[n1] = Math.max(maxSum(Math.floor(n1/2)) + maxSum(Math.floor(n1/3)) + maxSum(Math.floor(n1/4)) + maxSum(Math.floor(n1/5)), n1);
    return memo[n1];
  }

  return maxSum(n);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum possible by using the given equation f(n) = max( (f(n/2) + f(n/3) + f(n/4) + f(n/5)), n).