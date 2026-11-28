function remove_length(test_str: string, K: number): string { 
    return test_str.split(' ').filter(word => word.length !== K).join(' ');
}

// Test
let test_str: string = "geeksforgeeks is best for geeks";
let K: number = 5;
let result: string = remove_length(test_str, K);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove all the words with k length in the given string.