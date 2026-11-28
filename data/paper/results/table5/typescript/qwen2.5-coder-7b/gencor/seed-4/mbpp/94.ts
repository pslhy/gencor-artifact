
function index_minimum(test_list: [string, number][]): string { 
    return test_list.reduce((prevVal: [string, number], currVal: [string, number]) => {
        if (currVal[1] < prevVal[1]) {
            return currVal;
        }
        return prevVal;
    })[0];
}

// Example usage:
console.log(index_minimum([["x", 3], ["y", 1], ["z", 2]])); // Output: "y"

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an array of arrays, write a function that returns the first value of the array with the smallest second value.
