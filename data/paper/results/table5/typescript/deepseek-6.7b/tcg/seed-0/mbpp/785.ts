function tuple_str_int(test_str: string): [number, number, number] {
    const nums = test_str.split(',').map(Number);
    return [nums[0], nums[1], nums[2]];
}

// Usage:

const result = tuple_str_int("5,10,15");

// result will be [5, 10, 15]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert array string to integer array.