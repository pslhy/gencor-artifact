
function Find_Min_Length(lst: number[][]): number { return lst.map(a => a.length).reduce((a: number, b: number) => a < b ? a : b); }

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the length of the smallest array in an array of arrays.
