function lcs_of_three(X: string, Y: string, Z: string): number {
  let m: number = X.length;
  let n: number = Y.length;
  let o: number = Z.length;

  let L: number[][][] = Array.from(Array(m+1), _ => Array.from(Array(n+1), _0 => new 
  Number(n+1)).map(_1 => new Number(o+1).valueOf() as any) as any[][])


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/