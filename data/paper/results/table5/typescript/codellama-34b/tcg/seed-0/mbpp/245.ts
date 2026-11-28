function max_sum(arr: number[]): number {
    const n = arr.length;
    if (n === 0) return 0;
  
    let inc = 0; // maximum increasing
    let max = arr[0]; // global maximum
  
    // find the maximum increasing subsequence
    for (let i = 1; i < n; i++) {
        inc = Math.max(inc + arr[i], arr[i]);
        max = Math.max(max, inc);
    }
  
    // find the maximum decreasing subsequence
    let dec = 0; // maximum decreasing
    for (let i = n - 2; i >= 0; i--) {
        dec = Math.max(dec + arr[i], arr[i]);
        max = Math.max(max, dec);
    }
  
    return max;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.