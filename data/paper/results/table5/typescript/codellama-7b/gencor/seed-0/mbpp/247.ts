
function lps(str: string): number {
  const dp: number[][] = [];
  let max = 0;
  
  for (let i = 0; i < str.length; i++) {
    dp[i] = new Array<number>(i + 1).fill(0);
    for (let j = 0; j <= i; j++) {
      if (str[i] === str[j] && (i - j <= 1 || dp[j + 1][i - 1])) {
        dp[i][j] = 1;
      }
      if (dp[i][j] + 1 > max) {
        max = dp[i][j] + 1;
      }
    }
  }
  return max;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the length of the longest palindromic subsequence in the given string.
