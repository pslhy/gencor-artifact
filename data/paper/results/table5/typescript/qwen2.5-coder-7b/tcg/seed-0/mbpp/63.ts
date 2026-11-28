function max_difference(test_list: [number, number][]): number { 
  return test_list.reduce((acc: number, val: string) => Math.max(acc, Math.abs(parseInt(val.split(",")[0]) - parseInt(val.split(",")[1]))), -Infinity);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between available pairs in the given array array.