
function unique(l: number[]): number[] {
  const sorted = l.sort((a, b) => a - b);
  const result = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] !== result[result.length - 1]) {
      result.push(sorted[i]);
    }
  }

  return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Return sorted unique elements in an array
//     >>> unique([5, 3, 5, 2, 3, 3, 9, 0, 123])
//     [0, 2, 3, 5, 9, 123]
