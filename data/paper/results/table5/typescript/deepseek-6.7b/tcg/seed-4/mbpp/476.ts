function big_sum(nums: number[]): number {
    return nums.reduce((maxSoFar:number, curNum:number) => Math.max(maxSoFar, curNum), nums[0]) 
           + nums.reduce((minSoFar:number, curNum:number) => Math.min(minSoFar, curNum), nums[0]);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the largest and smallest value in a given array.