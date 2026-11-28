
function reverse_Array_Upto_K(input: number[], k: number): number[] {
    let output = input.slice();
    for (let i = 0; i < k; i++) {
        const temp = output[i];
        output[i] = output[output.length - i - 1];
        output[output.length - i - 1] = temp;
    }
    return output;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to reverse an array upto a given position.
