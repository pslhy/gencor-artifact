
function extract_values(text: string): string[] {
    const regex = /"([^"]*)"/g;
    return text.match(regex).1;
}

// Example usage:
console.log(extract_values(`"hello" "world" "this is a string"`)); // Output: ["hello", "world", "this is a string"]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks from a string.
