function pair_wise(l1: number[]): [number, number][] {
  if (l1.length < 2) return [];
  return l1.map<[l1[0], l1[1]]
         .concat(l1.slice(1).map<[l1[1], l1[2]]
                      .concat(l1.slice(2).map<[l1[2], l1[3]]
                                      .concat(...
                                      .1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to return an array of all pairs of consecutive items in a given array.