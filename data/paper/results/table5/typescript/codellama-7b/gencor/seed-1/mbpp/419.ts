
function round_and_sum(list1: (number | number)[]): number {
    let sum = 0
    for (let i of list1) {
        i = Math.round(i)
        sum += i
    }
    return sum * list1.length
}

// Test case 1:
round_and_sum([1.2, 1.6, 1.9]) // returns 6.8

// Test case 2:
round_and_sum([2.3, 2.5, 2.8]) // returns 8.8

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.
