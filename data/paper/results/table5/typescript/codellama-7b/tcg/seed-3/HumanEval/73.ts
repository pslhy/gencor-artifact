function smallest_change(arr: number[]): number {
  let dp: number[][] = Array.from({ length: arr.length }, (v) => [0, 0]);

  // Initialize the dp table
  for (let i = 0; i < arr.length; i++) {
    dp[i][0] = 1;
    dp[i][1] = arr[i];
  }

  // Fill the dp table
  for (let i = arr.length - 2; i >= 0; i--) {
    for (let j = i + 1; j < arr.length; j++) {
      dp[i][0] = Math.min(dp[i][0], dp[j][1] - arr[i]);
      dp[i][1] = Math.min(dp[i][1], dp[j][0] - arr[i]);
    }
  }

  return Math.min(dp[0][0], dp[0][1]);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an array arr of integers, find the minimum number of elements that
//     need to be changed to make the array palindromic. A palindromic array is an array that
//     is read the same backwards and forwards. In one change, you can change one element to any other element.
//     For example:
//     >>> smallest_change([1, 2, 3, 5, 4, 7, 9, 6])
//     4
//     >>> smallest_change([1, 2, 3, 4, 3, 2, 2])
//     1
//     >>> smallest_change([1, 2, 3, 2, 1])
//     0