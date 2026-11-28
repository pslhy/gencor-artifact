
function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    const arr = [...a.slice(0, n)].flatMap(val => a.slice(0, n));
  
    let max_so_far = Number.MIN_SAFE_INTEGER;
    let curr_max = Number.MIN_SAFE_INTEGER;
  
    for (let i = 0; i < n * k; i++) {
        curr_max = Math.max(curr_max + arr[i], arr[i]);
        max_so_far = Math.max(max_so_far, curr_max);
    }
    
    return max_so_far;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
