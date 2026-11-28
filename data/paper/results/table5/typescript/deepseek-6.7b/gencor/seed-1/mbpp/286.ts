
function max_sub_array_sum_repeated(a: number[], n: number, k: number): number {
    let all_sum = a.reduce((total: number, num: number) => total + num, 0);

    let dp = Array(2*n+1).fill(0);
    let dp_i1 = 0;
    let dp_i_max = a[0];
    let dp_max = a[0];
    for (let i = 0; i < n; i++) {
        dp_i_max = Math.max(dp_i_max+a[i], a[i]);
        dp_max = Math.max(dp_max, dp_i_max);
        dp_i1 = Math.max(dp_i1+a[i], dp_i_max);
    }
    if (k == 1)
        return dp_max;
    dp[0] = dp_max;
    dp[1] = Math.max(dp_max, all_sum);
    for (let i = 2; i <= 2*n; i++) {
        dp_i_max = a[0];
        dp_max = a[0];
        for (let j = 0; j < n; j++) {
            dp_i_max = Math.max(dp_i_max+a[j%n], a[j%n]);
            dp_max = Math.max(dp_max, dp_i_max);
        }
        dp[i] = Math.max(dp_max, dp[i-1]+dp_max);
    }
    return Math.max(dp[n*(k-1)], dp[2*(n*(k-1))%(2*n)]+all_sum*(k-2));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
