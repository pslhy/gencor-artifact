
function find_Odd_Pair(A: number[], N: number): number {
    const xor = A.reduce((xor: number, currentValue: number) => xor ^ currentValue, 0);
    let result = 0;

    // If the xor of all elements is odd, there has to be odd number of pairs
    // with xor value odd, if the xor is even, there has to be even number of pairs
    // with xor value odd
    if (xor & 1) {
        result = (N + 1) / 2;
    } else {
        result = N / 2;
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose xor value is odd.
