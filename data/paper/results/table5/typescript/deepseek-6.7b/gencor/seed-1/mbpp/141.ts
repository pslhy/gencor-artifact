
function pancake_sort(nums: number[]): number[] {
    let current_size = nums.length;
    for(let i = 0; i < nums.length; i++){
        let max_index = -1;
        for(let j = 0; j < current_size; j++) {
            if(nums[j] > nums[max_index]) max_index = j;
        }
        if(max_index !== current_size - 1) {
            nums = [...nums.slice(0, max_index + 1).reverse(), ...nums.slice(max_index + 1)];
            nums = [nums[current_size - 1], ...nums.slice(0, current_size - 1).reverse()];
        }
        current_size -= 1;
    }
    return nums;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.
