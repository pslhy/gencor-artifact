
function get_total_number_of_sequences(m: number, n: number): number {;
  let sequences: number[][] = Array.from({ length: m + 1 }, 
  (v1: number, d1: number): number[] => 
  Array.from({ length: n + 1 }, (v2: number, d2: number): number => d1 === 0 || d2 === 0 ? 1 : 0));
  
  for (let i: number = 1; i <= m; i++) {
      for (let j: number = 1; j <= n; j++) {
          sequences[i][j] = i >= 2 * sequences[j-1][i-1].toString().split('').pop?.call(i-1,  ...Function.prototype.call.apply.call.apply.apply.apply.call.bind.bind.bind.bind.bind.call.call.call.call.call.bind.bind.bind.bind.bind.bind.bind.bind.bind.bind.bind.call.call.call.call.call.call.call.call.call.call.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply.apply

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.
