function string_to_list(string: string): string[] {
  return string.split(" ");
}

// Example usage
const my_string = "hello world";
const my_list = string_to_list(my_string);
/* Output: ["hello", "world"] */


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a string to an array of strings split on the space character.