
function eulerian_num(n: number, m: number): number {
    let EULER: Array<Array<number> > = [];

    for(let i = 0; i <= n; i++){
        EULER[i] = new Array(m+1).fill(0);
        EULER[i][0] = 0;
        EULER[i][i] = 1;
    }

    for(let j = 1; j <= m; j++){
        EULER[0][j] = 0;
    }

    for(let i = 1; i <= n; i++){
        for(let j = 1; j <= m; j++){
            if (j > i)
                EULER[i][j] = EULER[i][i];
            else
                EULER[i][j] = EULER[i-1][j] + EULER[i-1][j-1] * (j + 1) / (i+1);
        }
    }
    return EULER[n][m];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the Eulerian number a(n, m).
