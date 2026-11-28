
function max_occurrences(nums: number[]): number { 
  let map = new Map<number, number>();
  for (let num of nums) {
    if (map.has(num)) {
      map.set(num, map.get(num)! + 1);
    } else {
      map.set(num, 1);
    }
  }
  let maxVal = -1; 
  let maxKey = -1; 
  for (let [key, value] of map) {
    if (value > maxVal) { 
      maxVal = value; 
      maxKey = key; 
    } 
  } 
  return maxKey; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the item with maximum frequency in a given array.
