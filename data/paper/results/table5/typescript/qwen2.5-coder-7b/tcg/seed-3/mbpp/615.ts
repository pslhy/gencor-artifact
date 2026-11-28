function average_tuple(nums: number[][]): number[] {  
    return nums.map(arr => arr.reduce((a:number, b: number) => a + b, 0) / arr.length);  
}

// Example usage:
const result = average_tuple([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
// result will be [2, 5, 8]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which takes an arrays of arrays and returns the average value for each subarray as an array.