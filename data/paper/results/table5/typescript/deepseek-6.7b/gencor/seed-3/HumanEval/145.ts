
function order_by_points(nums: number[]): number[] {
    return nums.sort((a, b) => {
        const aPoints = Array.from(String(Math.abs(a)), Number).reduce((accumulator: number, currVal: number) => accumulator + currVal, 0);
        const bPoints = Array.from(String(Math.abs(b)), Number).reduce((accumulator: number, currVal: number) => accumulator + currVal, 0);
        return aPoints - bPoints || nums.indexOf(a) - nums.indexOf(b);
    });
}

console.log(order_by_points([1, 11, -1, -11, -12])) // expected output: [-1, -11, 1, -12, 11]
console.log(order_by_points([])) // expected output: []

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which sorts the given array of integers
//     in ascending order according to the sum of their digits.
//     Note: if there are several items with similar sum of their digits,
//     order them based on their index in original array.
//     For example:
//     >>> order_by_points([1, 11, -1, -11, -12])
//     [-1, -11, 1, -12, 11]
//     >>> order_by_points([])
//     []
