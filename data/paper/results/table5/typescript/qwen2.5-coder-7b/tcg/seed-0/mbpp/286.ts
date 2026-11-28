function max_sub_array_sum_repeated(a: number[], n: number, k: number): number { 
    let max_so_far = a[0] * k; 
    let curr_max = a[0] * k; 
    for (let i = 1; i < n * k; i++) { 
        curr_max = Math.max(a[i % n], curr_max + a[i % n]); 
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