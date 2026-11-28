function remove_uppercase(str1: string): string { 
  return str1.replace(/[A-Z]/g, "");
}

// Example usage:
const result = remove_uppercase("Hello World!");
const result2 = remove_uppercase("TypeScript is Fun!");


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove uppercase substrings from a given string.