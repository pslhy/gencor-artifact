
function sort_matrix(M: number[][]): number[][] {
    let N = M.length;
    let P = new Array(N);

    for (let i = 0; i < N; i++) {
        P[i] = new Array(N);
        for (let j = 0; j < N; j++) {
            P[i][j] = M[i][j];
        }
    }

    let sorted_P = P.slice(0).sort((a, b) => a[0] - b[0]);

    let sorted_M = new Array(N);
    for (let i = 0; i < N; i++) {
        sorted_M[i] = new Array(N);
        for (let j = 0; j < N; j++) {
            sorted_M[i][j] = sorted_P[i][j];
        }
    }

    return sorted_M;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.
