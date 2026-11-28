function combinations_colors(l: string[], n: number): string[][] {
  if (n == 1) {
    return l.map(x => [x]);
  }
  return l.map(x => [
    x,
    ...combinations_colors(l, n - 1).map(xs => [x, ...xs])
  ]).reduce((a1: number[], a2: number) => a2.toLocaleString() + a1.toLocaleString() + ", " + a2.toLocaleString() + a1.toLocaleString() + a2.toLocaleString() + a1.toLocaleString() + a2.toLocaleString() + a1.toLocaleString() + a2.toLocaleString() + ", " + a2 + a1 + ");  " + a2 +


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.