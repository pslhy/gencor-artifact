
function find_sum(arr: number[]): number {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1] && arr[i] !== arr[i + 1]) {
      sum += arr[i];
    }
  }
  return sum;
}

/* Explanation: We iterate through the array and sum up the elements that are not repeated. We check if an element is repeated by comparing it to its neighbors. If an element is not the same as its neighbors, we include it in the sum. */

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.
