function pancake_sort(nums: number[]): number[] { 
    for (let size = nums.length; size > 1; --size) {
        let maxIndex = 0;
        for (let i = 1; i < size; ++i) {
            if (nums[i] > nums[maxIndex]) {
                maxIndex = i;
            }
        }
        if (maxIndex !== size - 1) {
            nums = nums.slice(0, maxIndex + 1).reverse().concat(nums.slice(maxIndex + 1));
            nums = nums.slice(0, size).reverse().concat(nums.slice(size));
        }
    }
    return nums;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.