
function get_total_number_of_sequences(m: number, n: number): number {
    let dp = Array.from({ length: m+1 }, (v: number, i: number) => 0);
    dp[0] = 1; 
    let M = 1e9 + 7; 
    let sum = Array.from({ length: n+1 }, (v: number, i: number) => 0);
    sum[1] = m;

    for(let i = 2; i <= n; i++) {
        let min = 0;
        for(let j = 0; j <= m; j++) {
            if(j >= 2 * min + 1){
                dp[j] = sum[i-1] - dp[min] + 1;
                dp[j] = dp[j] < 0 ? dp[j] + M : dp[j];
            } else {
                dp[j] = sum[i-1];
            }
            sum[i] = (sum[i] + dp[j]) % M;
            min = j;
        }
    }

    return sum[n];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.
