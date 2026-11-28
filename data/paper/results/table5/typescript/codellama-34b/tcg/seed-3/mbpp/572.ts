function two_unique_nums(nums: number[]): number[] {
  let n1: number;
  let n2: number;
  for (let i = 0; i < nums.length - 1; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        n1 = nums[i];
        n2 = nums[j];
        nums.splice(i, 1);
        nums.splice(j - 1, 1);
        if (nums[i] === n2) {
          nums[i] = n1;
        } else if (nums[j - 1] === n2) {
          nums[j - 1] = n1;
        }
      }
    }
  }
  return nums;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove duplicate numbers from a given number of arrays.