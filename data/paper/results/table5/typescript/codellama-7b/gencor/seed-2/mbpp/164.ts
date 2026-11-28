
function are_equivalent(num1: number, num2: number): boolean {
    let divisors1 = new Set<number>();
    let divisors2 = new Set<number>();

    for (let i = 1; i <= num1; i++) {
        if (num1 % i === 0) {
            divisors1.add(i);
        }
    }

    for (let j = 1; j <= num2; j++) {
        if (num2 % j === 0) {
            divisors2.add(j);
        }
    }

    return Array.from(divisors1).length === Array.from(divisors2).length && Array.from(divisors1).every((divisor) => divisors2.has(divisor));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
