function pack_consecutive_duplicates(list1: any[]): any[][] { 
  return list1.reduce((acc: any, current: any, index: number, array: any[]) => {
    if (index === 0 || array[index - 1] !== current) {
      acc ==[...acc + [current, ...[]]  [current + [current, ...null
      ==[...acc + [current, ...[]]  [current + [current, ...null
    ==[...acc + [current + [current, ...null
    ==[...acc + [curren


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to pack consecutive duplicates of a given array elements into subarrays.