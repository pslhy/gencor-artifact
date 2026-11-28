
function are_equivalent(num1: number, num2: number): boolean {
    let divisors1 = new Set<number>([1]);
    let divisors2 = new Set<number>([1]);

    for (let i = 2; i <= Math.sqrt(num1); i++) {
        if (num1 % i === 0) {
            divisors1.add(i);
            divisors1.add(num1 / i);
        }
    }

    for (let i = 2; i <= Math.sqrt(num2); i++) {
        if (num2 % i === 0) {
            divisors2.add(i);
            divisors2.add(num2 / i);
        }
    }

    return divisors1.size === divisors2.size;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
