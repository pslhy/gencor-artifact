
function cummulative_sum(test_list: number[][]): number {
    let acc: number = 0;
    test_list.forEach(element => acc += element.reduce((acc: number, cur: number) => { return acc + cur }, 0));
    return acc;
}

// Example usage
const test_list: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(cummulative_sum(test_list)); // Output: 21

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the cumulative sum of all the values that are present in the given array of arrays.
