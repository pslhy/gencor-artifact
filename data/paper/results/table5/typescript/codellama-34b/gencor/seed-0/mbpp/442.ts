
function positive_count(nums: number[]): number {
  const positive_count = nums.reduce((acc: number, current: number) => acc + (current > 0 ? 1 : 0), 0)
  return positive_count / nums.length
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the ration of positive numbers in an array of integers.
