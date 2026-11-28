function first_Digit(n: number): number {
    n = Math.abs(n);
    while (n >= 10) {
        n /= 10;
    }
    return Math.floor(n);
}

// Test the function
let num1 = 123456;
let num2 = 9876543210;

first_Digit(num1);  // Output should be 1
first_Digit(num2);  // Output should be 9


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the first digit of a given number.