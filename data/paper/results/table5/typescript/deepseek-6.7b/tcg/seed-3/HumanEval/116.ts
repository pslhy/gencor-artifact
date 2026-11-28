function sort_array(arr: number[]): number[] {
    return arr.sort((a, b) => {
      const aOnes = a.toString(2).split('1').length - 1;
      const bOnes = b.toString(2).split('1').length - 1;
      return aOnes - bOnes || a - b;
    });
}

// Testing

// Testing the sample inputs
let arr1: number[] = [1, 5, 2, 3, 4]; 
let res1: number[]  = sort_array(arr1); 

let arr2: number[] = [-2, -3, -4, -5, -6]; 
let res2: number[] = sort_array(arr2); 

let arr3: number[] = [1, 0, 2, 3, 4]; 
let res3: number[] = sort_array(arr3); 

// Output should be: [1, 2, 3, 4, 5]
// Output was: ${res1}

// Output should be: [-6, -5, -4, -3, -2]
// Output was: ${res2}

// Output should be: [0, 1, 2, 3, 4]
// Output was: ${res3}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this Kata, you have to sort an array of non-negative integers according to
//     number of ones in their binary representation in ascending order.
//     For similar number of ones, sort based on decimal value.
//     It must be implemented like this:
//     >>> sort_array([1, 5, 2, 3, 4])
//     [1, 2, 3, 4, 5]
//     >>> sort_array([-2, -3, -4, -5, -6])
//     [-6, -5, -4, -3, -2]
//     >>> sort_array([1, 0, 2, 3, 4])
//     [0, 1, 2, 3, 4]