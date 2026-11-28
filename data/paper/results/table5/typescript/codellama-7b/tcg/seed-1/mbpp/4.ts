function heap_queue_largest(nums: number[], n: number): number[] {
    const heap = [...nums]
    const result: number[] = []

    // Build a max heap
    for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
        heap_queue_largest(heap, i);
    }

    // Take the top n numbers from the heap
    for (let i = 0; i < n; i++) {
        result.push(heap[0]);
        heap[0] = heap[heap.length - 1];
        heap.pop()!;
        heap_queue_largest(heap, 0);
    }

    return result;
}

// Heapify the array for the given index (from the bottom up)
function heap_queue_largest_impl(heap: number[], i: number): boolean {
    // Get the left and right child indices
    const left = i * 2 + 1;
    const right = i * 2 + 2;

    // Get the largest of the three nodes
    let largest = i;

    if (left < heap.length && heap[left] > heap[largest]) {
        largest = left;
    }

    if (right < heap.length && heap[right] > heap[largest]) {
        largest = right;
    }

    // If the largest index is not the same as the current index, swap and repeat for the larger child
    if (largest !== i) {
        [heap[i], heap[largest]] = [heap[largest], heap[i]];
        heap_queue_largest_impl(heap, largest);
    }

    return largest === i;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.