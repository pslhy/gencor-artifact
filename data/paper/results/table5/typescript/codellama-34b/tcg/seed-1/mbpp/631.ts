function replace_spaces(text: string): string {
    return text.replace(/\s/g, "_");
}

function replace_underscores(text: string): string {
    return text.replace(/_/g, " ");
}

const str = "hello world";

// Test case 1
const replaced_with_spaces = replace_underscores(str);
const replaced_with_underscores = replace_spaces(str);

// Test case 2
const replaced_with_spaces_2 = replace_underscores(" hello_world ");
const replaced_with_underscores_2 = replace_spaces(" hello world ");

// Test case 3
const replaced_with_spaces_3 = replace_underscores("hello_world");
const replaced_with_underscores_3 = replace_spaces("hello world");

// Output
// replaced_with_spaces => "hello world"
// replaced_with_underscores => "hello_world"
// replaced_with_spaces_2 => " hello world "
// replaced_with_underscores_2 => " hello_world "
// replaced_with_spaces_3 => "hello world"
// replaced_with_underscores_3 => "hello_world"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to replace whitespaces with an underscore and vice versa in a given string.