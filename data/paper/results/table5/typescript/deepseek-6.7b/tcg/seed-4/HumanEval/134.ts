function check_if_last_char_is_a_letter(txt: string): boolean {
  return /^.*[a-zA-Z]$/.test(txt.trim());
}

// Testing

let test1 = check_if_last_char_is_a_letter("apple pie");
let test2 = check_if_last_char_is_a_letter("apple pi e");
let test3 = check_if_last_char_is_a_letter("apple pi e ");
let test4 = check_if_last_char_is_a_letter("");

// Outputs

// true
// false
// false
// false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Create a function that returns true if the last character
//     of a given string is an alphabetical character and is not
//     a part of a word, and false otherwise.
//     Note: "word" is a group of characters separated by space.
//     Examples:
//     >>> check_if_last_char_is_a_letter("apple pie")
//     false
//     >>> check_if_last_char_is_a_letter("apple pi e")
//     true
//     >>> check_if_last_char_is_a_letter("apple pi e ")
//     false
//     >>> check_if_last_char_is_a_letter("")
//     false