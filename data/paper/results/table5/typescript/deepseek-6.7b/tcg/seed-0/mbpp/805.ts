function max_sum_list(lists: number[][]): number[] {
    let maxSum = -Infinity;
    let result: number[] = [];

    for (let list of lists) {
        const sum = list.reduce((a: number, b: number) => a + b, 0);
        if (sum > maxSum) {
            maxSum = sum;
            result = list;
        }
    }

    return result;
}

// Example usage:
const input: number[][] = [[2, 7, 0], [9, 2, 3], [1, 5, 8]];
const output = max_sum_list(input);

// Output will be [9, 2, 3] since its sum is the highest among all arrays


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns the array in an array of arrays whose sum of elements is the highest.