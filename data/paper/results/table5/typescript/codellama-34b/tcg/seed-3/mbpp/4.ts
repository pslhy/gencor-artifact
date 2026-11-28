function heap_queue_largest(nums: number[], n: number): number[] {
  if (n < 1 || n > nums.length) {
    throw new Error("Invalid n");
  }

  // Build a heap queue of the first n elements
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heap_queue_largest(nums, i);
  }

  // Remove the first element and add the last element of the heap queue
  let result = new Array(n);
  for (let i = 0; i < n; i++) {
    result[i] = nums.shift()!;
    heap_queue_largest(nums, 0);
  }

  return result;
}

function heap_queue_largest_iterative(nums: number[], k: number) : number[] {
  // Build a heap queue of the first k elements
  let root = Math.floor(k / 2) - 1;
  for (let i = root; i >= 0; i--) {
    heap_queue_largest_iterative(nums, i);
  }

  // Remove the first element and add the last element of the heap queue
  let result = new Array(k);
  for (let i = 0; i < k; i++) {
    result[i] = nums.shift()!;
    heap_queue_largest_iterative(nums, 0);
  }

  return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.