
function max_sub_array_sum(a: number[], size: number): number {
  if (size > a.length) {
    return 0;
  }

  let maxSum = a[0];
  let currentSum = a[0];

  for (let i = 1; i < size; ++i) {
    currentSum = Math.max(a[i], a[i] + currentSum);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the sum of the largest contiguous subarray in the given array.
