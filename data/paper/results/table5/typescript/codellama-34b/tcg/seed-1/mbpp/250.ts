function count_X(tup: number[], x: number): number {
    let count = 0
    for (let i = 0; i < tup.length; i++) {
        if (tup[i] == x) {
            count ++
        }
    }
    return count
}

// Test case 1
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const element = 5

let result = count_X(array, element)


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in an array and an element and counts the occcurences of the element in the array.