function heap_queue_largest(nums: number[], n: number): number[] {
  if (nums.length === 0) {
    return [];
  }

  // Build a max heap from the given array
  for (let i = Math.floor(nums.length / 2) - 1; i >= 0; i--) {
    heap_queue_largest(nums, i);
  }

  // Extract the n largest elements and return them in descending order
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(nums.shift()!);
    let largest = nums[0];
    for (let j = 1; j < nums.length; j++) {
      if (nums[j] > largest) {
        largest = nums[j];
      }
    }
    nums[0] = largest;
    heap_queue_largest(nums, 0);
  }
  return result.reverse();
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.