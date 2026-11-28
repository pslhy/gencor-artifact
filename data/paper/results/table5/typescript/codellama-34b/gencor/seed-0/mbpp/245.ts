
function max_sum(arr: number[]): number {
    const n = arr.length;
    if (n === 0) return 0;
  
    let inc = 0;
    let dec = n - 1;
    let max = -Infinity;
  
    while (inc < dec) {
        max = Math.max(max, arr[inc] + arr[dec]);
        if (max === arr[inc] + arr[dec]) {
            inc++;
            dec--;
        } else if (arr[inc] + arr[dec] > max) {
            dec--;
        } else {
            inc++;
        }
    }
  
    return max;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.
