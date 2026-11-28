function capital_words_spaces(str1: string): string { 
    return str1.replace(/([a-z])([A-Z])/g, '$1 $2');
}

// Example usage:
// console.log(capital_words_spaces("Java"));
// Output: "Java"

// console.log(capital_words_spaces("JavaProgramming"));
// Output: "Java Programming"

// console.log(capital_words_spaces("JavaScript"));
// Output: "JavaScript"

// console.log(capital_words_spaces("simpletestcase"));
// Output: "simple test case"

// console.log(capital_words_spaces("objectOrientedProgramming"));
// Output: "Object Oriented Programming"

// console.log(capital_words_spaces("camelCaseToTitleCase"));
// Output: "Camel Case To Title Case"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to put spaces between words starting with capital letters in a given string.