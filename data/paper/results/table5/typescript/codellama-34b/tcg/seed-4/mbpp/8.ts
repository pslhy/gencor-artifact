function square_nums(nums: number[]): number[] {
   return nums.map((num) => num ** 2);
}

const nums = [1, 2, 3, 4];
const squared_nums = square_nums(nums);

/*
Output:
[1, 4, 9, 16]
*/


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find squares of individual elements in an array.