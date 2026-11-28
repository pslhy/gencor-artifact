function count_rotation(arr: number[]): number {
    let min_index = arr.indexOf(Math.min(...arr));
    return min_index;
}

let arr = [15, 16, 19, 20, 25, 1, 3, 4, 5, 7, 10, 14];

let rotations = count_rotation(arr);

// Print the number of rotations
rotations !== undefined ? rotations : 'Error: The array is not sorted';


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of rotations required to generate a sorted array. https://www.geeksforgeeks.org/count-of-rotations-required-to-generate-a-sorted-array/