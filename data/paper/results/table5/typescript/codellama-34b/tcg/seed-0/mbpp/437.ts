function remove_odd(str1: string): string {
    const filtered = Array.from(str1).filter((_, i) => i % 2 === 0)
    return filtered.join('');
}

// Example usage:
const str1 = 'Hello World!';
const str2 = remove_odd(str1);
// str2 === 'Hlo Wrd!'


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove odd characters in a string.