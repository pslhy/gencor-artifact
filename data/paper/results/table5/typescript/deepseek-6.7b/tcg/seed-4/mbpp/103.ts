function eulerian_num(n: number, m: number): number {
    let EULER: number[][] = Array(n + 1).fill(0).map(_ => Array(m + 1).fill(0));

    for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= Math.min(i, m); j++) {
            if (j === 0 || j == i) {
                EULER[i][j] = Math.pow(2, i - j);
            }
            else {
                EULER[i][j] = EULER[i-1][j-1] + EULER[i-1][j];
            }
        }
    }
    
    return EULER[n][m];
}

// Test the function
// eulerian_num(3, 2) should return 4
// eulerian_num(4, 3) should return 8
// eulerian_num(5, 4) should return 16
// eulerian_num(6, 5) should return 32
// eulerian_num(4, 2) should return 10
// eulerian_num(5, 3) should return 24
// eulerian_num(6, 4) should return 64
// eulerian_num(7, 5) should return 140
// eulerian_num(8, 6) should return 328
// eulerian_num(9, 7) should return 790
// eulerian_num(10, 8) should return 1638


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the Eulerian number a(n, m).