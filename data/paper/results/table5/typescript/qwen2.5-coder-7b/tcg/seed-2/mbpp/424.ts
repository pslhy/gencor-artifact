function extract_rear(test_tuple: [string, string, string]): string[] { 
    return test_tuple [2].split('').reverse()[0]
    .concat(test_tuple [1].split('').reverse()[0])
    .concat(test_tuple [0].split('').reverse()[0])
    .split('');
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract only the rear index element of each string in the given array.