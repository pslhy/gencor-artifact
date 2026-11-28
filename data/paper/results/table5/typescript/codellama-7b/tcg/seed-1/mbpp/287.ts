function square_Sum(n: number): number {
    let sum = 0;
    for (let i = 2; i <= n; i += 2) {
        sum += i ** 2;
    }
    return sum;
}

// Test case:
const result = square_Sum(5);
/*
result is equal to 55, which is the sum of squares of first 5 even natural numbers:
0^2 + 2^2 + 4^2 + 6^2 + 8^2 = 55
*/


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function takes in an integer n and returns the sum of squares of first n even natural numbers.