function all_unique(test_list: number[]): boolean {
    let numSet = new Set(test_list);
    return numSet.size === test_list.length;
}

let array1 = [1, 2, 3, 4, 5];
let array2 = [1, 2, 2, 4, 5];

//All elements in array1 are unique
let output1 = all_unique(array1);

//Not all elements in array2 are unique
let output2 = all_unique(array2);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check if the elements of a given array are unique or not.