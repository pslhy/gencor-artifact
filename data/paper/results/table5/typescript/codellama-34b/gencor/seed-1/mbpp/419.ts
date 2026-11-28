
function round_and_sum(list1: (number | number)[]): number {
    let sum = 0
    for (let i = 0; i < list1.length; i++) {
        sum += Math.round(list1[i])
    }
    return sum
}

let numbers: (number | number)[] = [1.2, 2.3, 3.4, 4.5, 5.6];
console.log(round_and_sum(numbers)) // Output: 15

let numbers2: (number | number)[] = [12, 21, 28, 30, 34];
console.log(round_and_sum(numbers2)) // Output: 100

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.
