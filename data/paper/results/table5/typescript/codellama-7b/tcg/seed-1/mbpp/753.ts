function min_k(test_list: [string, number][], K: number): [string, number][] {
    const result: [string, number][] = [];
    for (let i = 0; i < K; i++) {
        if (test_list[i] === undefined) {
            break;
        }
        result.push(test_list[i]);
    }
    return result;
}

const test_cases = [
    ["test1", 100],
    ["test2", 100],
    ["test3", 100],
    ["test4", 200],
    ["test5", 100],
    ["test6", 100],
    ["test7", 100],
    ["test8", 100],
    ["test9", 100],
    ["test10", 100]
];

const K = 5;
const result = min_k(test_cases as [string, number][], K);

result.forEach((test) => {
    // do something with each result
    const test_name: string = test[0];
    const test_score: number = test[1];
});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/tsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cots of test cases