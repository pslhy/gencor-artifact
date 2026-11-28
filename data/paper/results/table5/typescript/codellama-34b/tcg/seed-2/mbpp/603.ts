function get_ludic(n: number): number[] {
    let result: number[] = []
    for (let i = 1; i <= n; i++) {
        if (isNaN(result[i - 1]) || result[i - 1] === i) {
            result.push(i)
        } else {
            result.push(NaN)
        }
    }
    return result
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get all lucid numbers smaller than or equal to a given integer.