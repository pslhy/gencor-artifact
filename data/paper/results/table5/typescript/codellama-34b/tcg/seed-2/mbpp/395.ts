function first_non_repeating_character(str1: string): string | undefined {
    let result: string | undefined = undefined;
    for (const char of str1) {
        if (str1.indexOf(char) === str1.indexOf(char, 1)) {
            result = char;
            break;
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the first non-repeated character in a given string.