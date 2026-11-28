
function sort_counter(dict1: {[key: string]: number}): [string, number][] {
  const arr: [string, number][] = [];
  for (const key of Object.keys(dict1)) {
    arr.push([key, dict1[key]]);
  }
  return arr.sort((a, b) => a[1] - b[1]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.
