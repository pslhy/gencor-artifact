
function extract_quotation(text1: string): any[] {
  const results = text1.match(/".*?"/g);
  return results ? results.map(result => result.slice(1, result.length - 1)) : [];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.
