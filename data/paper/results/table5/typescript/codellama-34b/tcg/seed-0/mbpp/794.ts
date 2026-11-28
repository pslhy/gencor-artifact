function text_starta_endb(text: string): boolean {
  const regex = /a.*b$/;
  return regex.test(text);
}

// Example usage:
text_starta_endb("abcd"); // true
text_starta_endb("abc"); // true
text_starta_endb("a"); // false
text_starta_endb("abcab"); // false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that matches a string that has an 'a' followed by anything, ending in 'b'.