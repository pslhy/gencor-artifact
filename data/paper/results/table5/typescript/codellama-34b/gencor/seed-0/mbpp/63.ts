
function max_difference(test_list: [number, number][]): number {
    const sorted_list = test_list.sort((a, b) => a[0] - b[0]);
    let max_diff = 0;
    for (let i = 1; i < sorted_list.length; i++) {
        const current_diff = sorted_list[i][0] - sorted_list[i - 1][1];
        max_diff = Math.max(max_diff, current_diff);
    }
    return max_diff;
}

const test_list = [[1, 5], [17, 25], [7, 10], [10, 13], [12, 20], [22, 27]];
console.log(max_difference(test_list.sort((a, b) => a[0] - b[0] 
      || b[1] - a[1] 
      || a[2] - b[2] 
      || b[3] - a[3] 
      || a[4] - b[4] 
      || b[5] - a[5] 
     ? -1 : 1)
      
  
  
  
  
  .reverse()
  .slice(0, 5)
  .map(p => [p[0], p[1]])
  .sort((a, b) => a[0] - b[0] 
      || b[1] - a[1] 
     ? -1 : 1)
  .map(p => [p[0], p[1]])));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between available pairs in the given array array.
