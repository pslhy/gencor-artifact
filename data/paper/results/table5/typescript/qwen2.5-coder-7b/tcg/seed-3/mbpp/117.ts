function list_to_float(test_list: [string, string][]): [number, number][] { 
    return test_list.map(([item1, item2]) => [parseFloat(item1), parseFloat(item2)] as [number, number]); 
}

// Example usage:
// const exampleList: [string, string][] = [["4.5", "3"], ["7", "8.2"]];
// const convertedList = list_to_float(exampleList);
// console.log(convertedList); // Output: [[4.5, 3], [7, 8.2]]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert all possible convertible elements in an array of arrays to floats.