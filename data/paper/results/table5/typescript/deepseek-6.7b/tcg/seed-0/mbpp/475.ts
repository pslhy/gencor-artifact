function sort_counter(dict1: {[key: string]: number}): [string, number][] {
    const dictEntries: [string, number][] = Object.entries(dict1 as any as {[key: string]: number} | [string, number][] | any[] | null | undefined | boolean | number | string | {[key: string]: number} | (() => string) | (


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.