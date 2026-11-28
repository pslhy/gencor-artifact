function reverse_words(s: string): string {
   let tokens: string[] = s.split(' ');
   let result: string = "";
   for (let i = tokens.length - 1; i >= 0; i--) {
       result += tokens[i];
       if (i > 0) {
           result += " ";
       }
   }
   return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to reverse words seperated by spaces in a given string.