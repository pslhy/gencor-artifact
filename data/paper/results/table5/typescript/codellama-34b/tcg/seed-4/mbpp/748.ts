function capital_words_spaces(str1: string): string {
   let arr: string[] = [];
   for (let i: number = 0; i < str1.length; i++) {
       arr.push(str1[i]);
       if (str1[i] === str1[i].toUpperCase()) {
           arr.push(' ');
       }
   }
   return arr.join('');
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to put spaces between words starting with capital letters in a given string.