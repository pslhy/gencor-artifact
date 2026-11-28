
function pancake_sort(nums: number[]): number[] {
  while(true) {
    let max_pos = nums.reduce((cur_max_pos: number, n: number, i: number) => n > nums[cur_max_pos] ? i : cur_max_pos, 0);
    if (max_pos === 0) {
      return nums;
    }
    nums = [
      ...nums.slice(0, max_pos),
      nums[max_pos],
      ...nums.slice(max_pos + 1),
    ];
  }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.
