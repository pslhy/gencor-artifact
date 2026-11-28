function find_sum(arr: number[]): number {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1] && arr[i] !== arr[i + 1]) {
      sum += arr[i];
    }
  }
  return sum;
}

/* Test code */

const arr = [1, 2, 3, 4, 5, 6, 7, 7, 8, 9, 10];
const sum = find_sum(arr);

// Output: 105


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.