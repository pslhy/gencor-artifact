function frequency_lists(list1: number[][]): {[key: number]: number} {
   const flattened_list = list1.reduce((a: number[], b: number[]) => a.concat(b), []);
   const frequency_map = flattened_list.reduce((a: number[], b: number) => {
       a[b] = (a[b] || 0) + 1;
       return a;
   }, []);
   return frequency_map.reduce((a: number[], b: number) => {
       a[Object.keys(b)[0] + ': ' + Object.keys(b)[1] + ' = ' + b.toString() + ', ' + Object.keys(b)[2] + ': ' + b.toString() + ', ' + Object.keys(b)[3


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find frequency of each element in a flattened array of arrays, returned in an object.