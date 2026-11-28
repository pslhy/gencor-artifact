
function bell_number(n: number): number {
    let bell: Array<Array<number> > = new Array(n+1);
    for (let i = 0; i <= n; i++) {
        bell[i] = new Array(n+1);
    }

    bell[0][0] = 1;
    for (let i = 1; i <= n; i++) {
        // Explicitly fill for j = 0
        bell[i][0] = bell[i-1][i-1];

        // Fill for remaining values of j
        for (let j = 1; j <= i; j++) {
            bell[i][j] = bell[i-1][j-1] + bell[i][j-1];
        }
    }

    return bell[n][0];
}

function partition(n: number): number[] {
    let result: number[] = [];
    for (let i = 0; i <= n/ 2; i++) {
        result.push(bell_number(i));
    }
    return result;
}

console.log(partition(10));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of ways to partition a set of Bell numbers.
