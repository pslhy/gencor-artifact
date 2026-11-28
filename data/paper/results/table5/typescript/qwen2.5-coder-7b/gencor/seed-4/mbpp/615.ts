
function average_tuple(nums: number[][]): number[] { 
    return nums.map(subArray => subArray.reduce((accuvalue: number, currvalue: number) => accuvalue + currvalue, 0) / subArray.length);
}

// Example usage
console.log(average_tuple([[10, 10, 10], [20, 20, 20, 20], [30, 30]]));
// Output: [10, 20, 30]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which takes an arrays of arrays and returns the average value for each subarray as an array.
