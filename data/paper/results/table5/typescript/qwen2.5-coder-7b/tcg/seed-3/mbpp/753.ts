function min_k(test_list: [string, number][], K: number): [string, number][] { 
    test_list.sort((a, b) => a[1] - b[1]);
    return test_list.slice(0, K);
}

// Test cases
const test1 = min_k([["John", 10], ["Jim", 3], ["Jack", 2], ["Jacob", 9]], 2);
const test2 = min_k([["apple", 50], ["banana", 20], ["cherry", 80]], 1);
const test3 = min_k([["Alice", 100], ["Bob", 50], ["Charlie", 75]], 3);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/tsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cots of test cases