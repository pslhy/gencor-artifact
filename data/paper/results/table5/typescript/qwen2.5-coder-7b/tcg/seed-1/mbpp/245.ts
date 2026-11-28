function max_sum(arr: number[]): number { 
    const n: number = arr.length; 
    const inc: number[] = new Array(n).fill(0); 
    const dec: number[] = new Array(n).fill(0); 
  
    for (let i = 0; i < n; i++) {
        inc[i] = dec[i] ==[arr[i]]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.