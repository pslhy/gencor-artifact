function remove_whitespaces(text1: string): string {
    return text1.replace(/\s/g, '');
}
let text1 = 'V a r b h a l a    B a s u    O';
let text2 = 'Remove  All Whitespaces';
let text3 = 'S p a c e s  S p e c i a l  C a r e d';;

let result1 = remove_whitespaces(text1);
let result2 = remove_whitespaces(text2);
let result3 = remove_whitespaces(text3);

//test

`${result1}`
`${result2}`
`${result3}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove all whitespaces from the given string.