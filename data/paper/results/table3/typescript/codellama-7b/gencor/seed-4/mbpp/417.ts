
function group_tuples(Input: string[][]): string[][] {
  const groups: Record<string, string[]> = {};
  let result: string[][] = [];

  for (const tuple of Input) {
    if (!groups[tuple[0]]) {
      groups[tuple[0]] = [tuple[1]];
    } else {
      groups[tuple[0]].push(tuple[1]);
    }
  }

  result = Object.entries(groups).map(([key, value]) => [key, value[0]]);

  return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find common first element in given array of arrays.
