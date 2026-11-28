
function remove_length(test_str: string, K: number): string {
   let tokens: Array<string> = test_str.split(' ');
   let length: number = tokens.length;
   for (let i: number = 0; i < length; i++) {
       if (tokens[i].length == K) {
           tokens.splice(i, 1);
           i--;
           length--;
       }
   }
   return tokens.join(' ');
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove all the words with k length in the given string.
