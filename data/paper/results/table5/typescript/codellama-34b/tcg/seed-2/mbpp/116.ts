function tuple_to_int(nums: [number, number, number]): number {
    let result = 0;
    for (let i = 0; i < nums[0].toString().length; i++) {
        const power = Math.pow(10, nums[0].toString().length - i - 1);
        result += nums[0] * power;
        result += nums[1] * power;
        result += nums[2] * power;
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a given array of positive integers into a single integer.