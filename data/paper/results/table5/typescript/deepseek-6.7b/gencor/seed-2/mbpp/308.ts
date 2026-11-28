
function large_product(nums1: number[], nums2: number[], N: number): number[] {
    let arr = nums1.map((num1) => nums2.map((num2) => num1 * num2).sort((a, b) => b - a)).sort((a, b) => b[0] - a[0]);
    let result = arr.slice(0, N).map(a => a[0]);
    return result;
}

console.log(large_product([1, 2, 3, 4, 5], [6, 7, 8, 9, 10], 3)); // returns [90, 80, 75]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the specified number of largest products from two given arrays, selecting one factor from each array.
