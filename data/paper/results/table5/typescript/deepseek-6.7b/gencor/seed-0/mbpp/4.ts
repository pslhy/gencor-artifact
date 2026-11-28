
function heap_queue_largest(nums: number[], n: number): number[] {
    const retrieve = (array: number[]) => {
        let max = array[0];
        let index = -1;
        for (let i = 0; i < array.length; i++) {
            if (array[i] > max) {
                max = array[i];
                index = i;
            }
        }
        array.splice(index, 1);
        return max;
    }
  
    let largestNums: number[] = [];
    for(let i = 0; i < n; i++) {
        largestNums.push(retrieve(nums));
    }
    return largestNums.sort((a, b) => b - a);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the n largest integers from a given array of numbers, returned in descending order.
