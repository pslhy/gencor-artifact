
function find_adverb_position(text: string): [number, number, string] {
   const tokens: Array<string> = text.split(' ');
   const adverbs: Array<string> = [ 'v API:', 'really', 'very', 'too', 'adorably', 'nicely', 'fast', 'rapidly', 'quickly' ];
   let adverb_indices: Array<number> = [];
   let adverb_text: Array<string> = [];
   let i: number = 0;
   for (const token of tokens) {
       if (token.toLowerCase() === 'verb') {
           i = tokens.indexOf(token);
           if (!adverb_indices.includes(i)) {
               adverb_indices.push(i);
               adverb_text.push(token);
           }
       }
   }
   const response_data: [number, number, string] = [adverb_indices.length, adverb_indices[0], adverb_text[0]];
   return response_data;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb and their positions in a given sentence.
