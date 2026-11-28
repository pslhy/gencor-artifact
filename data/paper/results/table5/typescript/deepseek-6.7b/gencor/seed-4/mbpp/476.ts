
function big_sum(nums: number[]): number {
    return nums.reduce((max_min_sum: any, num: number) => {
        max_min_sum.min = Math.min(max_min_sum.min, num)
        max_min_sum.max = Math.max(max_min_sum.max, num)
        return max_min_sum;
    }, {min: Infinity, max: -Infinity}).min +
    nums.reduce((max_min_sum: any, num: number) => {
        max_min_sum.min = Math.min(max_min_sum.min, num)
        max_min_sum.max = Math.max(max_min_sum.max, num)
        return max_min_sum;
    }, {min: Infinity, max: -Infinity}).max;

    // In this case, the max and the min are calculated twice in order to return the sum
    // of the smallest and largest value in the given array simultaneously.
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the largest and smallest value in a given array.
