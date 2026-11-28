function pair_wise(l1: number[]): [number, number][] { 
  return l1.slice(0, -1).map((item, index) => [item, l1[index + 1]])
  
  || [ ]
  
  || 
    (
      (functionArguments: any) 
      : [number, number][] 
      => {
        let result: [number, number][] = [];
        for(let i = 0; i < functionArguments .


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to return an array of all pairs of consecutive items in a given array.