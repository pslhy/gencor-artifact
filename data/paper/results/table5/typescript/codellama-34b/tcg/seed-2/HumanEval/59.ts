function largest_prime_factor(n: number): number {
    let largestFactor = 1;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0 && isFinite(i)) {
            largestFactor = i;
            break;
        }
    }
    return largestFactor;
}

function isFactor(n: number, x: number): boolean {
    return n % x === 0;
}

function isPrime(n: number): boolean {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (isFactor(n, i)) return false;
    }
    return true;
}

function isFiinite(n: number): boolean {
    return n !== Infinity && !Number.isNaN(n);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Return the largest prime factor of n. Assume n > 1 and is not a prime.
//     >>> largest_prime_factor(13195)
//     29
//     >>> largest_prime_factor(2048)
//     2