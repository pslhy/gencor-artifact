
function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    let dp = Array(k).fill(0).map((x) => Array(a.length).fill(Number.MIN_SAFE_INTEGER));
    for (let i = 0; i < a.length; i++) {
        dp[0][i] = a[i];
        for (let j = 1; j < k; j++) {
            dp[j][i] = Math.max(dp[j - 1][i - 1] + a[i], a[i]);
        }
    }
    let result = -Number.MAX_SAFE_INTEGER;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j <= i; j++) {
            result = Math.max(result, dp[j][i] + (i - j) * a[j]);
        }
    }
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
