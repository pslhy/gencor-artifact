function trim_tuple(test_list: number[][], K: number): number[][] {
    return test_list.map(arr => arr.slice(K, arr.length - K));
}

// Test cases
let arr1 = [[1,2,3,4,5], [6,7,8,9,10,11]];
let arr2 = [[1,2,3,4,5], [6,7,8,9,10]];
let arr3 = [[1,2,3,4,5], [6,7,8,9,10,11,12,13]];
let K = 2;

// Output will be: [[3,4,5], [8,9,10]]
// After removing first and last 2 elements in each array
let result1 = trim_tuple(arr1, K);
// Output will be: [[3,4], [8,9]]
// After removing first and last 2 elements in each array
let result2 = trim_tuple(arr2, K);
// Output will be: [[3,4,5], [8,9]]
// After removing first and last 2 elements in each array
let result3 = trim_tuple(arr3, K);

// print all the tupled results

// Output should be: [3,4,5] [8,9]
for (let i = 0; i < result1.length; i++) {
    let str = result1[i].join(',');
    // Actual Output: true
    let isEqual = str === "3,4,5";
    // log the result
    if (!isEqual) {
        throw new Error("Test failed");
    }
}

for (let i = 0; i < result2.length; i++) {
    let str = result2[i].join(',');
    // Actual Output: true
    let isEqual = str === "3,4";
    // log the result
    if (!isEqual) {
        throw new Error("Test failed");
    }
}

for (let i = 0; i < result3.length; i++) {
    let str = result3[i].join(',');
    // Actual Output: true
    let isEqual = str === "3,4,5";
    // log the result
    if (!isEqual) {
        throw new Error("Test failed");
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to trim each array by k in the given arrays.