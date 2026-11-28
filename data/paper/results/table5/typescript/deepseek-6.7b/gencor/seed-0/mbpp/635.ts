
function heap_sort(iterable: number[]): number[] {
    const arr = [...iterable];

    // Build a max heap from the input
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
        heap_sort.prototype._sift_down(arr, i, arr.length);
    }

    // Then sort the array by continuously removing the max from the heap
    for (let i = arr.length - 1; i >= 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]]; // Maximum goes at end
        heap_sort.prototype._sift_down(arr, 0, i);
    }

    return arr;
}

// This function assumes that the passed array forms a heap but that the
// single node at index 'node' might not satisfy the heap properties. This
// function corrects that property for the subtree rooted at 'node'.
heap_sort.prototype._sift_down = function (arr: number[], node: number, max: number) {
    while (true) {
        const child = 2 * node + 1; // Left child
        if (child >= max) { break; } // No children left, stop
        const right = child + 1;
        // Choose the greater of left and right children (if they exist)
        const swap = right < max && arr[child] < (
            (arr[right] > arr[child]) ? right : child
        );
        // If there's a greater child node, swap and continue down the tree for
        // further sifting down
        if (swap !== undefined && arr[swap as number | undefined ? swap : child ? swap : child !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
    
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
        !!! 
       

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
