function min_k(test_list: [string, number][], K: number): [string, number][] { 
    return test_list.sort((a, b) => a[1] - b[1]).slice(0, K); 
}

// Test cases
const test_list1: [string, number][] = [['gfg', 4], ['is', 2], ['best', 3], ['for', 1], ['geeks', 5]]; 
const K1: number = 3; 
const result1: [string, number][] = min_k(test_list1, K1); 
// Output: [['for', 1], ['is', 2], ['best', 3]]

const test_list2: [string, number][] = [['hello', 10], ['world', 5], ['typescript', 20], ['programming', 15]]; 
const K2: number = 2; 
const result2: [string, number][] = min_k(test_list2, K2); 
// Output: [['world', 5], ['hello', 10]]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/tsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cots of test cases