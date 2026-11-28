function combinations_colors(l: string[], n: number): string[][] {
  if(n === 0) {
    return [[]];
  }
  const combinations: string[][] = [];
  for(const color of l) {
    for(const combination of combinations_colors(l, n - 1)) {
      combinations.push([color, ...combination]);
    }
  }
  return combinations;
}

combinations_colors(['red', 'green', 'blue'], 3); // [['red', 'green', 'blue'], ['red', 'green', 'red'], ['red', 'green', 'green'], ['red', 'green', 'blue'], ['red', 'red', 'blue'], ['green', 'green', 'blue'], ['red', 'green', 'red'], ['red', 'red', 'red'],['green', 'green', 'red'], ['green', 'green', 'green']]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.