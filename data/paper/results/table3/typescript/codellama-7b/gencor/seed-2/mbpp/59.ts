
function is_octagonal(n: number): number {
    let root = Math.floor(Math.sqrt(n));
    let x = Math.ceil((2 * root)/ Math.sqrt(3));
    return x ** 3 - n;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth octagonal number.
