function count(lst: boolean[]): number {
  return lst.filter(Boolean).length;
}

// Example usage:
const lst = [true, false, false, true, true];
const count1 = count(lst); // 3


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count true booleans in the given array.