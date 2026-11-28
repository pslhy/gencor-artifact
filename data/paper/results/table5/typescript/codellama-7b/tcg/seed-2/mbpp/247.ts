function lps(str: string): number {
  let dp = Array(str.length).fill(0).map((_, i) =>
    Array(str.length).fill(0).map((__) => 0)
  );

  for (let i = str.length - 1; i >= 0; i--) {
    for (let j = i; j < str.length; j++) {
      if (str[i] === str[j]) {
        dp[i][j] = 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j - 1], dp[i + 1][j]) + 1;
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