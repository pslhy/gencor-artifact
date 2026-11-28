function sum_to_n(n: number): number {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

// Test cases

// For small numbers
let result = sum_to_n(30);
result;

result = sum_to_n(100);
result;

result = sum_to_n(5);
result;

result = sum_to_n(10);
result;

result = sum_to_n(1);
result;


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     sum_to_n is a function that sums numbers from 1 to n.
//     >>> sum_to_n(30)
//     465
//     >>> sum_to_n(100)
//     5050
//     >>> sum_to_n(5)
//     15
//     >>> sum_to_n(10)
//     55
//     >>> sum_to_n(1)
//     1