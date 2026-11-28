function min_k(test_list: [string, number][], K: number): [string, number][] {
    // sort the list in ascending order
    test_list.sort((a, b) => a[1] - b[1]);

    // return first K records of the sorted list
    return test_list.slice(0, K);
}

let test_list = [["d", 5], ["f", 3], ["a", 10], ["b", 20], ["c", 4]];
let K = 3;

let result = min_k(test_list.slice(0, K * 2 - 1).sort((a, b) => a[1] > b[1] ? 1 : -1).concat(test_list.slice(K * 2 - 1, test_list.length).sort((a, b) => a[1] < b[1] ? 1 : -1 ))


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/tsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cots of test cases