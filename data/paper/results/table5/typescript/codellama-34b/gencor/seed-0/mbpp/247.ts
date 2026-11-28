
function lps(str: string): number {
   const dp: number[][] = [];
   for (let i = 0; i < str.length; i++) {
       dp[i] = [0];
   }
   for (let i = 0; i < str.length; i++) {
       for (let j = 0; j < dp[i].length - 1; j++) {
           if (str[i] === str[j]) {
               dp[i][j + 1] = dp[i][j] + 1;
           } else {
               dp[i][j + 1] = Math.max(dp[i][j], dp[j][i]);
           }
       }
   }
   return dp[str.length - 1][str.length - 1];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the length of the longest palindromic subsequence in the given string.
