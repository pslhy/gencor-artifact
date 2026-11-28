function text_starta_endb(text: string): boolean {
    return text.startsWith('a') && text.endsWith('b');
}

text_starta_endb('apple');   // true
text_starta_endb('banana');  // true
text_starta_endb('orange');  // false
text_starta_endb('b');      // false
text_starta_endb('a');      // false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that matches a string that has an 'a' followed by anything, ending in 'b'.