function are_equivalent(num1: number, num2: number): boolean {
    let divisors1 = [];
    for (let i = 1; i <= Math.sqrt(num1); i++) {
        if (num1 % i === 0) {
            divisors1.push(i);
            if (i !== Math.sqrt(num1)) {
                divisors1.push(num1 / i);
            }
        }
    }
    let divisors2 = [];
    for (let i = 1; i <= Math.sqrt(num2); i++) {
        if (num2 % i === 0) {
            divisors2.push(i);
            if (i !== Math.sqrt(num2)) {
                divisors2.push(num2 / i);
            }
        }
    }
    return divisors1.every((divisor1) => divisors2.includes(divisor1)) && divisors2.every((divisor2) => divisors1.includes(divisor2));
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.