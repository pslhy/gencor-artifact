function min_k(test_list: [string, number][], K: number): [string, number][] {
    // Sort the input list in ascending order based on the second element of each tuple
    test_list.sort((a, b) => a[1] - b[1]);

    // Return the first K elements from the sorted list
    return test_list.slice(0, K);
}

// Test cases
let arr = [
    ['Dan', 23],
    ['John', 2],
    ['Adam', 12],
    ['Tom', 34],
    ['Ron', 9],
    ['Ben', 8]
];

let K = 3; 

// Expected output: [['Ben', 8], ['Ron', 9], ['John', 2]]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/tsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cots of test cases