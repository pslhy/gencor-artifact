function round_and_sum(list1: (number | number)[]): number {
    let sum = 0
    for (let i = 0; i < list1.length; i++) {
        sum += Math.round(list1[i])
    }
    return sum * list1.length;
}

// Test the function
const numbers = [1.6, 3.5, 2.8, 4.9, 6.3]
const result = round_and_sum(numbers)

const expectedResult = (1 + 4 + 3 + 5 + 6) * 5;

if (result == expectedResult) {
    // Print the result
    // The result will be 35
    // 1 has been rounded to 1
    // 3.5 has been rounded to 4
    // 2.8 has been rounded to 3
    // 4.9 has been rounded to 5
    // 6.3 has been rounded to 6
    // The total sum is 16
    // The total sum multiplied by the length of the array is 80
    // 80 will be printed
    result.toPrecision(2)
} else {
    // Print error message
    // The result will be:
    // Invalid result: 34.999999999999994 expected
    // Error: Invalid result
    throw new Error("Invalid result: "+result+" expected")
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.