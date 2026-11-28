
function max_sum(arr: number[]): number {
    let maxSum = 0;

    for (const [start, end] of arr.entries()) {
        // Calculate the sum of the bitonic subsequence starting at index start
        let sum = 0;
        for (let i = start; i <= end; i++) {
            sum += arr[i];
        }

        // Compare the sum with the maximum sum found so far
        if (sum > maxSum) {
            maxSum = sum;
        }
    }

    return maxSum;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.
