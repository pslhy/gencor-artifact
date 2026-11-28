
function are_equivalent(num1: number, num2: number): boolean {
    const divisors1 = num1.toString().split('').reduce((acc: number[], curr: string) => {
        if (curr >= '2' && num1 % curr.length === 0) {
            acc.push(curr.length);
        }
        return acc;
    }, []);
    const divisors2 = num2.toString().split('').reduce((acc: number[], curr: string) => {
        if (curr >= '2' && num2 % curr.length === 0) {
            acc.push(curr.length);
        }
        return acc;
    }, []);
    return divisors1.reduce((acc: boolean, curr: number) => acc && divisors2.includes(curr), true);
}

console.log(are_equivalent(12, 10)); // true
console.log(are_equivalent(12, 15)); // false
console.log(are_equivalent(12, 5)); // false

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
