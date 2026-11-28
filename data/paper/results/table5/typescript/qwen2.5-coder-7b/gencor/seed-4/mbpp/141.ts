
function pancake_sort(nums: number[]): number[] { 
    for (let size = nums.length; size > 1; --size) {
        let maxIndex = 0;
        for (let i = 1; i < size; ++i) {
            if (nums[i] > nums[maxIndex]) {
                maxIndex = i;
            }
        }
        if (maxIndex < size - 1) {
            let fromHead = 0;
            let toHead = maxIndex;
            while (fromHead < toHead) {
                [nums[fromHead], nums[toHead]] = [nums[toHead], nums[fromHead]];
                ++        continue

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.
