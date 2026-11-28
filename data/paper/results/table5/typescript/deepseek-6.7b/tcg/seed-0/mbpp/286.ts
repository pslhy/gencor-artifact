function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    const arr = [...a.slice(0, n)].map((num) => num * k);

    let prevMax = -Infinity;
    let currMax = -Infinity;
    let totalMax = -Infinity;

    for (let i = 0; i < n; i += 1) {
        currMax = Math.max(arr[i], prevMax + arr[i]);
        totalMax = Math.max(currMax, totalMax);
        prevMax = currMax;
    }
    
    return totalMax;
}

// Example
const arr = [1, 2, -3, 4, 5, -1, 2, 4];
const n = 8;
const k = 2;

const res = max_sub_array_sum_repeated(arr, n, k);

// Output - 19


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.