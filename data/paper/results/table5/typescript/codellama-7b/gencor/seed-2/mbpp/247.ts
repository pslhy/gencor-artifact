
function lps(str: string): number {
  let dp = Array(str.length).fill(0).map((_, j) => Array(str.length).fill(0));
  let max = 0;
  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < str.length; j++) {
      if (i == j) dp[i][j] = 1;
      else if (str[i] == str[j]) {
        dp[i][j] = dp[i + 1][j - 1] + 2;
        max = Math.max(max, dp[i][j]);
      }
    }
  }
  return dp[0][str.length - 1];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the length of the longest palindromic subsequence in the given string.
