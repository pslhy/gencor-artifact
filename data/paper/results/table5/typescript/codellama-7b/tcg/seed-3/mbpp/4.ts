function heap_queue_largest(nums: number[], n: number): number[] {
  if(n >= nums.length || n == 0) {
    return nums.sort((a, b) => b - a);
  }

  // Build a max heap from the input array
  for(let i = Math.floor(n / 2); i >= 0; i--) {
    heap_queue_largest(nums, i);
  }

  // Find the largest element in the heap
  const largest = nums[0];

  // Replace the largest element with the last element
  // and reheapify the remaining elements
  nums[0] = nums[n - 1];
  heap_queue_largest(nums.slice(0, n - 1), 0);

  return [largest];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.