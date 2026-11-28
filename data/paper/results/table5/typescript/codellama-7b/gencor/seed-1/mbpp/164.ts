
function are_equivalent(num1: number, num2: number): boolean {
    const divisors1 = num1.toString().split('');
    const divisors2 = num2.toString().split('');
    return divisors1.reduce((accumulator: number, current: string) => accumulator + Number(current), 0) === divisors2.reduce((accumulator: number, current: string) => accumulator + Number(current), 0);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
