
function get_pairs_count(arr: number[], sum: number): number {
  const pairs = arr
    .map((x) => ({ x: x, sum: x + sum }))
    .filter((x) => x.sum === sum)
    .map((x) => ({ x: x.x, sum: x.sum }));
  return pairs.length;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,
