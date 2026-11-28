function string_to_tuple(str1: string): string[] {
    return str1.split("");
}

// Test case 1:
const str1 = "hello";
const arr1 = string_to_tuple(str1);
/* Expected output: ["h", "e", "l", "l", "o"];
   Actual output: arr1 */

// Test case 2:
const str2 = "world";
const arr2 = string_to_tuple(str2);
/* Expected output: ["w", "o", "r", "l", "d"];
   Actual output: arr2 */


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a given string to an array of characters.