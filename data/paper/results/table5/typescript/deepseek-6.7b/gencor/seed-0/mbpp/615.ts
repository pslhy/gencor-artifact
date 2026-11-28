
function average_tuple(nums: number[][]): number[] {
    let result: number[] = [];
    
    for(let i = 0; i < nums.length; i++) {
        let sum = 0.0;
        for(let j = 0; j < nums[i].length; j++) {
            sum += nums[i][j];
        }
        result.push(sum/ nums[i].length);
    }
    
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which takes an arrays of arrays and returns the average value for each subarray as an array.
