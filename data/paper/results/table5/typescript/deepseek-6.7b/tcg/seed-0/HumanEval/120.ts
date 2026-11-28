function maximum(arr: number[], k: number): number[] {
    const nums = new Array(1001).fill(0);
    const result = new Array(k).fill(0);
    for (const num of arr) {
        nums[num + 1000] += 1;
    }
    for (let i = 1000; i >= 0 && k > 0; --i) {
        while (nums[i] > 0 && k > 0) {
            result[--k] = i - 1000;
            nums[i] -= 1;
        }
    }
    return result;
}

// Test the function

// Example 1
let arr = [-3, -4, 5];
let k = 3;
let output1 = maximum(arr, k);

// Example 2
let arr2 = [4, -4, 4];
let k2 = 2;
let output2 = maximum(arr2, k2);

// Example 3
let arr3 = [-3, 2, 1, 2, -1, -2, 1];
let k3 = 1;
let output3 = maximum(arr3, k3);

// Print the result

// Example 1
let result = maximum([-3, -4, 5], 3);
result.forEach(element => {
    result.push(element);
});

// Example 2
let result2 = maximum([4, -4, 4], 2);
result2.forEach(element => {
    result2.push(element);
});

// Example 3
let result3 = maximum([-3, 2, 1, 2, -1, -2, 1], 1);
result3.forEach(element => {
    result3.push(element);
});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an array arr of integers and a positive integer k, return a sorted array
//     of length k with the maximum k numbers in arr.
//     Example 1:
//     >>> maximum([-3, -4, 5], 3)
//     [-4, -3, 5]
//     Example 2:
//     >>> maximum([4, -4, 4], 2)
//     [4, 4]
//     Example 3:
//     >>> maximum([-3, 2, 1, 2, -1, -2, 1], 1)
//     [2]
//     Note:
//     1. The length of the array will be in the range of [1, 1000].
//     2. The elements in the array will be in the range of [-1000, 1000].
//     3. 0 <= k <= len(arr)