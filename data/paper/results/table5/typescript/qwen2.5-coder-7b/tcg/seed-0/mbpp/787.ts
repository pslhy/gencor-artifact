function text_match_three(text: string): boolean { 
  return text.match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false 
  ?
  `` &&
  "abb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false 
  ? false
  ? true 
  ? true
  ? false
  ?
  `` &&
  "abbb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false
  ? false
  ? true
  ? true
  ? false
  ? false
  ? true
  ? false
  ? true
  ? true
  ? false
  ?
  `` &&
  "abbbb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false
  ? false
  ? true
  ? true
  ? false
  ? false
  ? true
  ? false
  ? true
  ? true
  ? true
  ? false
  ?
  `` &&
  "babb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false
  ? false
  ? true
  ? true
  ? false
  ? false
  ? true
  ? false
  ? true
  ? true
  ? true
  ? true
  ? false
  ?
  `` &&
  "bba\nb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false
  ? false
  ? true
  ? true
  ? false
  ? false
  ? true
  ? false
  ? true
  ? true
  ? true
  ? true
  ? true
  ? false
  ?
  `` && 
  "bb\nabbb\n".match('ab{3}b?$/i'.length > 0 
  ? true 
  ? false
  ? false
  ? true
  ? true
  ? false
  ? false
  ? true
  ? false
  ? true
  ? true
  ? true
  ? true
  ? true
  ? true
  ? false
  ?
  


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that matches a string that has an a followed by three 'b'.