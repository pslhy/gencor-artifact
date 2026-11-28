function heap_sort(iterable: number[]): number[] {
    const heap = [...iterable]
    const length = heap.length;

    // Build heap
    for (let i = Math.floor(length / 2) - 1; i >= 0; i--) {
        heap_sort(heap);
    }

    // Sort heap
    for (let i = length - 1; i > 0; i--) {
        // Swap the first and last elements
        const temp = heap[0];
        heap[0] = heap[i];
        heap[i] = temp;

        // Heapify the last element
        heap_sort(heap.slice(0, i));
    }

    return heap;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.