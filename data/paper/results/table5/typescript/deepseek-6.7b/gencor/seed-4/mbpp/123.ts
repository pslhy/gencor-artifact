
function amicable_numbers_sum(limit: number): number {
    let sum = 0;
    for (let a = 1; a < limit; a++) {
        let b = sum = 0;
        for (let i = 1; i < a; i++) {
            if (a % i == 0) {
                sum += i;
            }
        }
        if ((sum < limit) && (sum !== a)) {
            b = sum;
            sum = 0;
            for (let j = 1; j < b; j++) {
                if (b !== a && b % j == 0) {
                    sum += j;
                }
            }
            if (sum === a) {
                sum += b;
            }
        }
    }
    return sum;
}

console.log(amicable_numbers_sum(3000));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.
