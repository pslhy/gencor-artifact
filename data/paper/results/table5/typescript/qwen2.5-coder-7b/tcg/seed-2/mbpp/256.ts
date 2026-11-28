function count_Primes_nums(n: number): number { 
    let count = 0;
    for (let num = 2; num < n; num++) {
        if (isFinite(num)) {
            count++;
        }
    }
    return count;
}

function isFinite3(num: number): boolean {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return num > 1;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.