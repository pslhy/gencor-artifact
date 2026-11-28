function fibfib(n: number): number {
    if (n <= 1) {
        return 0;
    } else if (n === 2) {
        return 1;
    }
    return fibfib(n-1) + fibfib(n-2) + fibfib(n-3);
}

function fibfibIterative(n: number): number {
    if (n <= 1) {
        return 0;
    }
    let a = 0;
    let b = 0;
    let c = 1;
    for (let i = 3; i <= n; i++) {
        a = b;
        b = c;
        c = a + b + c;
    }
    return c;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     The FibFib number sequence is a sequence similar to the Fibbonacci sequnece that's defined as follows:
//     fibfib(0) == 0
//     fibfib(1) == 0
//     fibfib(2) == 1
//     fibfib(n) == fibfib(n-1) + fibfib(n-2) + fibfib(n-3).
//     Please write a function to efficiently compute the n-th element of the fibfib number sequence.
//     >>> fibfib(1)
//     0
//     >>> fibfib(5)
//     4
//     >>> fibfib(8)
//     24