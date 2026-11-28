function remove_odd(l: number[]): number[] {
    return l.filter(num => num % 2 === 0);
}

const numbers = [-1, 0, 1, 2, 3, 4, 5];

const result = remove_odd(numbers);

// Test case 1
const expected = [-1, 0, 2, 4];

// Test case 2
const expected2 = [1, 2, 5];

// Test case 3
const expected3 = [-1, 0, 1, 2, 3, 4, 5];


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove odd numbers from a given array.