
function sum_div(number: number): number {
    const divisors = new Set<number>();
    for (let i = 1; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            divisors.add(i);
            divisors.add(number / i);
        }
    }
    return Array.from(divisors).reduce((a: number, b: number) => a + b, 0);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to return the sum of all divisors of a number.
