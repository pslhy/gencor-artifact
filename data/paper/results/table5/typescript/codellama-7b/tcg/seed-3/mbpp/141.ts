function pancake_sort(nums: number[]): number[] {
  while(true) {
    let max_pos = nums.reduce((cur_max_pos: number, num: number, i: number, arr: number[]) => Math.max(cur_max_pos, i), 0);
    if(nums[max_pos] > nums[max_pos + 1]) {
      nums.forEach((num: number, i: number, arr: number[]) => {
        if(num === nums[max_pos]) {
          nums.push(num);
          nums.splice(max_pos, 1);
        }
      });
    }
    else {
      break;
    }
  }
  return nums;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.