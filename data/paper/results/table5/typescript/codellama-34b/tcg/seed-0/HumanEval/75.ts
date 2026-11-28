function is_multiply_prime(a: number): boolean {
    if (a <= 100) {
        let factors = [];
        for (let i = 2; i <= Math.sqrt(a); i++) {
            if (a % i === 0) {
                factors.push(i);
                factors.push(a / i);
            }
        }
        if (factors.length === 3 && factors[0] * factors[1] * factors[2] === a) {
            return true;
        } else {
            return false;
        }
    }
    return false;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns true if the given number is the multiplication of 3 prime numbers
//     and false otherwise.
//     Knowing that (a) is less then 100.
//     Example:
//     >>> is_multiply_prime(30)
//     true
//     30 = 2 * 3 * 5