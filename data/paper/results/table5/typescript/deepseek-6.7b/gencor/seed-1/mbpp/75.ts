
function find_tuples(test_list: [number, number, number][], K: number): [number, number, number][] {
    return test_list.filter(([a, b]) => a % K === 0 && b % K === 0);
}

let K = 2;
let test_list = [[5, 6, 7], [8, 2, 10], [4, 8, 11], [10, 20, 30]];

console.log(find_tuples(test_list as [number, number, number][], K));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find arrays which have all elements divisible by k from the given array of arrays.
