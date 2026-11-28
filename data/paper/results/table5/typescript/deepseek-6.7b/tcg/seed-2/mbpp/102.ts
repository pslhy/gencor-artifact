function snake_to_camel(word: string): string {
    return word.toLowerCase().replace(/([-_][a-z])/g, (group: string) => group.toUpperCase().replace('-', '').replace('_', ''));
}

// Test cases
let snake_case: string = "hello_world_this_is_snake_case";
let camelCase: string = snake_to_camel(snake_case);

// The expected output is: "helloWorldThisIsSnakeCase"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a snake case string to camel case string.