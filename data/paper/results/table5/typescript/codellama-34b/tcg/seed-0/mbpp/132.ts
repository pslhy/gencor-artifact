function tup_string(tup1: string[]): string {
    return tup1.join('\n');
}

const tup2 = ['a', 'b', 'c'];

const output1 = tup_string(tup2);

output1; // => 'a\nb\nc'


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert an array to a string.