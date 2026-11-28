function combinations_colors(l: string[], n: number): string[][] {
    const result: string[][] = [];
    const permute = (arr: string[], m: number) 
        : string[] => {
            if (m === 0) {
                return [""];
            }

            const ret: string[][] = [];
            for (let i = 0; i < arr.length; i++) {
                const rest: string[][] = permute(arr.slice(i + 1), m - 1)
                    .map(s =>


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.