function heap_queue_largest(nums: number[], n: number): number[] {
   if (nums.length === 0 || n === 0) {
      return [];
   }
   const queue = [];
   for (const num of nums) {
      if (queue.length < n) {
         queue.push(num);
      } else if (num > queue[0]) {
         queue[0] = num;
      }
      heap_queue_largest(queue, 0);
   }
   return queue;
}

function heap_queue_largest_recursive(queue: number[], i: number): void {
   let largest = i;
   const left = 2 * i + 1;
   const right = 2 * i + 2;

   if (left < queue.length && queue[left] > queue[largest]) {
      largest = left;
   }

   if (right < queue.length && queue[right] > queue[largest]) {
      largest = right;
   }

   if (largest !== i) {
      [queue[i], queue[largest]] = [queue[largest], queue[i]];
      heap_queue_largest_recursive(queue, largest);
   }
}

function heap_queue_largest_pageload(nums: number[], n: number): number[] {
   const queue = [];
   for (const num of nums) {
      if (queue.length < n) {
         queue.push(num);
      } else if (num > queue[0]) {
         queue[0] = num;
      }
   }
   return queue.sort((a, b) => b - a);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.