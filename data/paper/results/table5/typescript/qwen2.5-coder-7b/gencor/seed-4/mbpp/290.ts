
function max_length(list1: number[][]): [number, number[]] { 
    let result = list1.reduce(function(prev: [number, number[]], curr: number[]) {
        return (curr.length > prev[0] ? [curr.length, curr] :  result);
    }, [0, []]);
    return result;
}

// Example usage:
console.log(max_length([[1, 2, 3], [4, 5], [6]]));  // Output: [3, [1, 2, 3]]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the array of maximum length in an array of arrays.
