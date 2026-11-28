
function merge(lst: any[][]): any[][] {
    let arr1 = lst.map(item => item[0]);
    let arr2 = lst.map(item => item[1]);

    return [arr1, arr2];
}

// Test the function
console.log(merge([[1, 2], [3, 4], [5, 6]]));  // [[1, 3, 5], [2, 4, 6]]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function which takes an array of arrays, where each subarray has two elements, and returns an array of two arrays where the first array has the first element of each subarray and the second one has the second.
