
function heap_sort(iterable: number[]): number[] { 
  let size = iterable.length;

  // Create a max heap
  for (let step = Math.floor(size / 2) - 1; step >= 0; step--) {
    heap_sort((iterable, step, size) => {
      let largest = step;
      let left = 2 * step + 1;
      let right = 2 * step + 2;

      // If left child is larger than root
      if (left < size && iterable[largest] < iterable[left]) {
        largest = left;
      }

      // If right child is larger than largest so far
      if (right < size && iterable[largest] < iterable[right]) {
        largest = right;
      }

      // If largest is not root
      if (largest !== step) {
        let temp = iterable[largest];
        iterable[largest] = iterable[step];
        iterable[step] = temp;

        // Recursively heapify the affected sub-tree
        heap_sort(iterable,  



















... iterable[largest],  
      )
    }  
  }

  
  / HEAPIFY 
  / Removewebkit-line-clamp1-latter-webkit-line-clamt-children-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-webkit-line-clamp-gap-webkit-line-clamp-
  forwhile(size > 1) 
  (iterable,) 
  = iterable[0]
  -- * size  * 1
  * size  *
  size / 2
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  1
    *  1
  *  10
  *  
  - 1
  / 0
  /  1
  /  1
  /  0
  /  10
  / - 10
  /  10
  /  100

  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  100
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  110
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
  /  120
 

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
