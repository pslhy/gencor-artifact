function median_numbers(a: number, b: number, c: number): number {
    let result = [a, b, c].sort((a2, b2) => a2 - b2)
    const len = result.length
    return len % 2 === 0 ? (result[parseInt(len / 2 - 1.0/2.0 + 'e' + 0)] + result[parseInt(len / 2 - 1.0/2.0 + 'e' + 1)]) / 2 : result[parseInt(len / 2.0 - 0.0 + 'e' + 0)];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of three numbers.