
function remove_duplicates(numbers: number[]): number[] {;
  const seen = new Set<number>();
  const result = new Set<number>();

  for (const num of numbers) {
    if (!seen.has(num)) {
      seen.add(num);
    } else {
      result.add(num);
    }
  }

  return numbers.filter(num => !result.has(num));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     From an array of integers, remove all elements that occur more than once.
//     Keep order of elements left the same as in the input.
//     >>> remove_duplicates([1, 2, 3, 2, 4])
//     [1, 3, 4]
