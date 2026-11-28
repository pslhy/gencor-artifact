
function extract_freq(test_list: [number, number][]): number {
  let freq: { [key: number]: number; } = {};
  test_list.forEach(function(x) {
    if(freq[x[1]] === undefined) {
      (freq[x[1]] = 0) + 1;
    }
  })
  return Object.keys(freq).length;
}

// Test case 1: 
console.log(extract_freq([[1, 2], [2, 3], [3, 4], [1, 2]])) // 3

// Test case 2: 
console.log(extract_freq([[1, 2], [2, 3], [3, 4], [4, 5], [1, 2], [5, 6]])) // 4

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.
