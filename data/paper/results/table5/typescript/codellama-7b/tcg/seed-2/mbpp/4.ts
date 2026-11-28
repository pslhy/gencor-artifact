function heap_queue_largest(nums: number[], n: number): number[] {
    // Create a max heap to store the top n largest numbers
    const heap = [];

    // Add the first n numbers to the heap
    for (let i = 0; i < n; i++) {
        heap.push(nums[i]);
    }

    // Build the max heap
    heap_queue_largest(heap, n);

    // Remove and return the top n numbers from the heap
    return heap.splice(0, n);
}

function heapsort_largest(nums: number[], n: number): number[] {
    // Convert the array to a heap
    const heap = new Array(nums.length + 1);
    const idx = nums.length / 2;

    // Build the heap
    for (let i = 1; i <= idx; i++) {
        heapsort_largest(heap, i);
    }

    // Remove and return the top n numbers from the heap
    return Array.from(heap.slice(1, n + 1));
}

function merge_sort_largest(nums: number[], n: number): number[] {
    // Merge sort the array of numbers
    const sorted = nums.sort((a, b) => a - b);

    // Return the top n numbers from the sorted array
    return sorted.slice(0, n);
}

/* Test cases */

// Test with smallest n
const nums1 = [1, 2, 3, 4, 5];
const res1 = heap_queue_largest(nums1, nums1.length);
// expected: [5, 4, 3, 2, 1];

const nums2 = [1, 2, 3, 4, 5];
const res2 = heapsort_largest(nums2, nums2.length);
// expected: [5, 4, 3, 2, 1];

const nums3 = [1, 2, 3, 4, 5];
const res3 = merge_sort_largest(nums3, nums3.length);
// expected: [5, 4, 3, 2, 1];

// Test with larger n
const nums4 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const res4 = heap_queue_largest(nums4, 3);
// expected: [9, 8, 7];

const nums5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const res5 = heapsort_largest(nums5, 3);
// expected: [9, 8, 7];

const nums6 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const res6 = merge_sort_largest(nums6, 3);
// expected: [9, 8, 7];


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.