
function max_sum_list(lists: number[][]): number[] { return lists.reduce((acc: number[], curr: number[]): number[] => acc.reduce((a: number, b: number): number => a + b, 0) > curr.reduce((a: number, b: number): number => a + b, 0) ? acc : curr); }

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns the array in an array of arrays whose sum of elements is the highest.
