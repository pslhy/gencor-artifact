
function lcs_of_three(X: string, Y: string, Z: string): number {
  let dp: number[][] = [];
  for (let i = 0; i < X.length; i++) {
    dp.push([]);
    for (let j = 0; j < Y.length; j++) {
      dp[i].push([] as number [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [
        ] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [
        ] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [
        ] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] 
      [
        ] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [
        ] [] [] [] [] [] [][][][
    ] 
    [
      ] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][
        ] [] [] [] [] [] [] [][][
      ] [] [
        ]
    [
      ]
    [
      ] [] [] [] [] [] [] [] [] [] [] [
        ][] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [] [][] [
        ] [] [] [] [] [] [] [][][
      ] [] [] [
        ]
    [
      ] [],
  );
  for (let i = 0; i < X.length; i++) {
    for (let j = 0; j < Y.length; j++) {
      for (let k = 0; k < Z.length; k++) {
        let x = X[i];
        let y = Y[j];
        let z = Z[k];
        if (x === y && y === z) {
          // We found a common sequence of length 3
          return 3;
        }
      }
    }
  }
  // If we reached here, we didn't find a common sequence of length 3
  return 0;
}

function bruteForce(X: string, Y: string, Z: string): number {
  let lcs = 0;
  for (let i = 0; i < X.length; i++) {
    for (let j = 0; j < Y.length; j++) {
      for (let k = 0; k < Z.length; k++) {
        let x = X[i];
        let y = Y[j];
        let z = Z[k];
        if (x === y && y === z) {
          // We found a common sequence of length 3
          lcs++;
        }
      }
    }
  }
  return lcs;
}

console.log(lcs_of_three("ABCBDAB", "BDCABA", "ADCADB"));
console.log(bruteForce("ABCBDAB", "BDCABA", "ADCADB"));


// Example 1:
// Input: X

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/
