function sum(a: number, b: number): number {
    let sum_divisors = 0;
    let smaller = Math.min(a, b);
    for (let i = 1; i <= smaller; i++) {
        if (a % i === 0 && b % i === 0) {
            sum_divisors += i;
        }
    }
    return sum_divisors;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of common divisors of two given numbers.