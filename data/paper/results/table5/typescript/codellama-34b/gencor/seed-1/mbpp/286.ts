
function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    let max_sum = 0;
    let sum = 0;
    let i = 0;
    while (i < n) {
        sum = sum + a[i];
        if (sum < 0) {
            sum = 0;
        } else {
            if (sum > max_sum) {
                max_sum = sum;
            }
        }
        i++;
    }
    return max_sum * k;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
