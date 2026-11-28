function lcs_of_three(X: string, Y: string, Z: string): number { 
    const m: number = X.length; 
    const n: number = Y.length; 
    const o: number = Z.length; 

    const L: number[][][] = Array.from({ length: m + 1 }, 
                            _ => Array.from({ length: n + 1 }, 
                                _2 => new Number(0).valueOf))


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/