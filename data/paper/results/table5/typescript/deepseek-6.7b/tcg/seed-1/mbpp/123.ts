function amicable_numbers_sum(limit: number): number {
    let sum = 0;
    for (let i = 1; i <= limit; i++) {
        if (isNaN(i)) continue;
        let sum_factors = sum.toString().split('').reduce((accumulator: number, num: string) => accumulator + parseInt(num), 0);
        let sum_factors_of_sum_factors = sum_factors.toString().split('').reduce((accumulator: number, num: string) => accumulator + parseInt(num), 0);
        if (sum_factors_of_sum_factors === i && sum_factors !== sum_factors_of_sum_factors) {
            sum += i;
        }
    }
    return sum;
}

function sum_of_factors(num: number): number {
    let sum = 1;
    let sqrt = Math.sqrt(num);
    for (let i = 2; i <= sqrt; i++) {
        if (num % i === 0) {
            sum += i;
            if (num / i !== i) {
                sum += num / i;
            }
        }
    }
    return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.