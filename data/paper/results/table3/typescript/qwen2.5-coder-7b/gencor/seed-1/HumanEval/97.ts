
function multiply(a: number, b: number): number { // Function that takes two integers as input.
    // Get the last digit of each number by taking the remainder when divided by 10
    let lastDigitA = Math.abs(a) % 10;
    let lastDigitB = Math.abs(b) % 10;
    // Return the product of the last digits
    return lastDigitA * lastDigitB;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Complete the function that takes two integers and returns
//     the product of their unit digits.
//     Assume the input is always valid.
//     Examples:
//     >>> multiply(148, 412)
//     16
//     >>> multiply(19, 28)
//     72
//     >>> multiply(2020, 1851)
//     0
//     >>> multiply(14, -15)
//     20
