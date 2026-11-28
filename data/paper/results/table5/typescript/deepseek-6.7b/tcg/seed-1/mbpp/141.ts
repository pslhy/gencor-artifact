function pancake_sort(nums: number[]): number[] {
    let current_size = nums.length;
    for(let i = 0; i < nums.length; i++){
        let max_index = -1;
        let max_val = -Infinity;
        for(let j = 0; j < current_size; j++){
            if(nums[j] > max_val){
                max_val = nums[j];
                max_index = j;
            }
        }
        if(max_index != current_size - 1){
            let temp = nums[0];
            nums[0] = nums[max_index];
            nums[max_index] = temp;
            let temp2 = nums[current_size - 1];
            nums[current_size - 1] = nums[0];
            nums[0] = temp2;
        }
        current_size--;
    }
    return nums;
}

let nums = [2, 70, 15, 24, 78, 96, 54, 32, 89, 1];

let result = pancake_sort(nums);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.