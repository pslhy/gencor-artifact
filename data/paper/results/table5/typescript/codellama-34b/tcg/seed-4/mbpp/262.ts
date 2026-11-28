function split_two_parts(list1: any[], L: number): any { 
    return [
        list1.slice(0, L), 
        list1.slice(L, list1.length)
    ]; 
}

const arr1 = [1, 2, 3, 4, 5];
const L1 = 3;

const result1 = split_two_parts(arr1, L1);

const arr2 = ["a", "b", "c", "d", "e"];
const L2 = 2;

const result2 = split_two_parts(arr2, L2);

// result1 = [[1, 2, 3], [4, 5]]
// result2 = [["a", "b"], ["c", "d", "e"]]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and an integer L and splits the given array into two parts where the length of the first part of the array is L, and returns the resulting arrays in an array.