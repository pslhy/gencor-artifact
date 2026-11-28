
function heap_queue_largest(nums: number[], n: number): number[] {
    const heap = [...nums]
    const result: number[] = []

    // Build a max heap
    for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
        heap_queue_largest(heap, i)
    }

    // Extract the largest n numbers
    for (let i = 0; i < n; i++) {
        result.push(heap.shift()!)
    }

    return result
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.
