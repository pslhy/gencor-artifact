function union_elements(test_tup1: number[], test_tup2: number[]): number[] { 
    // Convert both tuples to sets to remove duplicates and then merge
    let merged = new Set([...test_tup1, ...test_tup2]);
    // Convert the set back to an array and sort it
    let sortedArray = Array.from(merged.values()).sort((a, b) => a - b);
    return sortedArray;
} 

// Test the function
let test_tup1: number[] = [1, 5, 3, 7, 9];
let test_tup2: number[] = [4, 3, 1, 4, 6, 9];
let res = union_elements(test_tup1, test_tup2);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the union of the elements of two given arrays and output them in sorted order.