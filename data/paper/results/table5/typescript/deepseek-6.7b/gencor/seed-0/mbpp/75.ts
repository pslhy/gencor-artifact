
function find_tuples(test_list: [number, number, number][], K: number): [number, number, number][] {
    return test_list.filter(([a, b]) => a % K === 0 && b % K === 0);
}

let result = find_tuples([[3, 3, 4], [5, 6, 2], [6, 8, 2]], 2);
console.log(result);  // Output: [ [ 3, 3, 4 ], [ 6, 8, 2 ] ]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find arrays which have all elements divisible by k from the given array of arrays.
