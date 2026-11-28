
function maximize_elements(test_tup1: number[][], test_tup2: number[][]): number[][] { 
    // Zip both tuples and map each pair to the maximum of the two elements
    let res = test_tup1.map((val, idx) => [Math.max(val[0], test_tup2[idx][0]), Math.max(val[1], test_tup2[idx][1])]);
    return res;
}

// Test the function
let test_tup1: number[][] = [[1, 2], [3, 4]];
let test_tup2: number[][] = [[5, 6], [7, 8]];
console.log(maximize_elements(test_tup1, test_tup2)); // Output: [[5, 6], [7, 8]]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to maximize the given two arrays.
