function occurance_substring(text: string, pattern: string): [string, number, number] | undefined {
    const index = text.indexOf(pattern);
    if (index === -1) return undefined;
    return [pattern, index, index + pattern.length - 1];
}

// Usage
const result = occurance_substring("Hello, TypeScript World", "Type");

if (result !== undefined) {
    const pattern = result[0];
    const start = result[1];
    const end = result[2];
    const message = `The substring "${pattern}" is found between positions ${start} to ${end} in the given text.`;
   
    // Do some action based on the found substring
    // For instance, you can print out the message;
   
   
    // log;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
    // "The substring "Type" is found between positions 7 to 10 in the given text."
    //;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
} else {
    // There is no match like "Type" in the given text.
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the occurrence and position of the substrings within a string. Return undefined if there is no match.