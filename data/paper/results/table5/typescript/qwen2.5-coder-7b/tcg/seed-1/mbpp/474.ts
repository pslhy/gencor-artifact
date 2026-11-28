function replace_char(str1: string, ch: string, newch: string): string { 
    return str1.split('').map(char => char === ch ? newch.toLowerCase() + newch.toUpperCase() + newch.charAt(2) + newch.charAt(3) + newch.charAt(4) + newch.charAt(5) + newch.charAt(6) + newch.charAt(7) + newch.charAt(8) + newch.charAt(9) + newch.charAt(10) + newc


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to replace characters in a string.