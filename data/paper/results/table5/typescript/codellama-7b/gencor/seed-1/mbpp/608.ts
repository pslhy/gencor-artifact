
function bell_Number(n: number): number {
    let result = 0;

    for (let i = 0; i < n; i++) {
        result += (bell_Number(i) * bell_Number(n - i - 1));
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find nth bell number.
