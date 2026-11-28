function tup_string(tup1: string[]): string {
    return tup1.join(' ');
}

// Example:
let array = ['This', 'is', 'a', 'sample', 'array'];
let result = tup_string(array);

// result = "This is a sample array"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert an array to a string.