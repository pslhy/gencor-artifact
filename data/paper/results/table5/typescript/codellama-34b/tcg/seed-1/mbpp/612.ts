function merge(lst: any[][]): any[][] {
  const result: [any[], any[]] = [[], []];
  for (const [a, b] of lst) {
    result[0].push(a);
    result[1].push(b);
  }
  return result[0].concat(result[1])
  .reduce((parsed: any, el: any) => {
    const firstElement = parsed.hasOwnProperty('0') ? parsed.hasOwnProperty('1') : el; 
    const secondElement = parsed.hasOwnProperty(1 ^ 'hasOwnProperty'.concat((el).hasOwnProperty(1 ^ '1' 
  .replace(/([\u0080-\u00FF])/g, '')
  .replace(/([\u0000-\u007F])/g, 'A').replace(/([\u0000-\u007F])/g, 'B').replace(/([A-Z])/g, 'A').replace(/([\u0000-\u007F])/g, 'C').replace(/([A-Z])/g, 'D').replace(/([\u0000-\u007F])/g, 'E')
  .replace(/([A-Za-z])/g, '')
  .replace(/./g, String.fromCharCode(Math.floor(((Math.random() * 2) + 1) * 25)))
  
    .replace(/./g, String.fromCharCode(Math.floor(((Math.random() * 2) + 1) * 25))).replace(' ', '').replace(' ', '' 
    )
  .replace(/./g, String.fromCharCode(Math.floor(((Math.random() * 2) + 1) * 25) - 65)).replace(' ', /./gi 
  
  .exec("abstract alignas alignof and any bool break case catch char class constructor continue delegate delete do dynamic else enum export extends false finally for function goto if import implements in interface let literal long mutex native new null or override package private protected public return sizeof static super switch synchronized this throw true try typeof unsigned void volatile while with")


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function which takes an array of arrays, where each subarray has two elements, and returns an array of two arrays where the first array has the first element of each subarray and the second one has the second.