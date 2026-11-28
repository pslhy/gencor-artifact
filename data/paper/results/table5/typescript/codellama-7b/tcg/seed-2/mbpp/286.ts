function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    let dp = Array(k).fill(0).map((_) => Array(a.length).fill(0));

    for (let i = 0; i < a.length; i++) {
        dp[0][i] = a[i];
    }

    for (let j = 1; j < k; j++) {
        for (let i = 0; i < a.length; i++) {
            dp[j][i] = Math.max(dp[j - 1][i], dp[j - 1][i + 1]);
        }
    }

    return dp[k - 1].reduce((a1: number, a2: number) => a1 + a2);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.