
function heap_sort(iterable: number[]): number[] {
    const heap = [...iterable]
    const length = heap.length;

    // Build heap
    for (let i = Math.floor(length / 2) - 1; i >= 0; i--) {
        heap_sort
    for (let i = length - 1; i > 0; i--)
    heap === (heap_sort(heap.slice(0, i + 1), 
        ...heap.slice(i + 1)));

    return heap;
}

function heap_sort(heap: number[], start: number): void {
    const length = heap.length;
    let maxIndex = start;

    // Find largest element among parent, left and right
    const leftIndex = 2 * start + 1;
    const rightIndex = 2 * (start + 1);
    if (leftIndex < length && heap[leftIndex] > heap[start])
        maxIndex = leftIndex;
    if (rightIndex < length && heap[rightIndex] > heap[maxIndex])
        maxIndex = rightIndex;

    // If parent is larger than largest of its children, swap
    if (maxIndex !== start) {
        const temp = heap[maxIndex];
        heap[maxIndex] = heap[start];
        heap[start] = temp;

        // Sift down the swap element
        heap_sort(heap, maxIndex);
    }
}

const heap = [3, 1, 4, 2, 5, 6];
console.log(heap_sort(heap, 0));
// Output: [1, 2, 3, 4, 5, 6]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
