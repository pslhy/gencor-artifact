function heap_queue_largest(nums: number[], n: number): number[] {
    const retrieve = (array: number[]) : number => {
        const root = array[0];
        array[0] = array.pop()!;
        
        let curr = 0;
        while (true) {
            let left = 2 * curr + 1;
            let right = 2 * curr + 2;
            let next = curr;
            
            if (left < array.length && array[left] > array[next]) {
                next = left;
            }
            if (right < array.length && array[right] > array[next]) {
                next = right;
            }
            if (next === curr) {
                break;
            }
        
            [array[curr], array[next]] = [array[next], array[curr]];
            curr = next;
        }
            
        return root;
    }
    
    const heap = [];
    for (let num of nums) {
        heap.push(num);
        let current = heap.length - 1;
        let parent = Math.floor((heap.length - 2) / 2);
        while (current > 0 && heap[current] > heap[parent]) {
            [heap[current], heap[parent]] = [heap[parent], heap[current]];
            current = parent;
            parent = Math.floor((current - 1) / 2);
        }
    }
    
    const largest_nums = [];
    for (let i=0; i<n; i++) {
        largest_nums.push(retrieve(heap));
    }
    return largest_nums.reverse();
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.