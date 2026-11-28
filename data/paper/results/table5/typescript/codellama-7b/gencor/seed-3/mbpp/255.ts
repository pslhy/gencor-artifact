
function combinations_colors(l: string[], n: number): string[][] {
  if(n === 0) {
    return [[]];
  }
  const combos = new Array(n);
  for(let i = 0; i < n; i++) {
    combos[i] = ['#'];
  }
  const result = new Array(n);
  for(let i = 0; i < l.length-n+1; i++) {
    for(let j = 0; j < n; j++) {
      combos[j] += l[i];
    }
    result.push(combos.slice());
  }
  return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.
