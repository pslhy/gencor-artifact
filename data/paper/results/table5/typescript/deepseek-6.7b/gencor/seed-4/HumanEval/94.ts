
function skjkasdkd(lst: number[]): number {
    function isPrime(num: number): boolean {
        if (num < 2) return false;
        for(let i = 2; i <= Math.sqrt(num); i++)
            if (num % i === 0) return false;
        return true;
    }

    function sumDigits(num: number): number {
        return num.toString().split('').reduce((a: number, b: string) => a + parseInt(b), 0);
    }

    let largestPrime = -Infinity;

    for (let num of lst) {
        if (isPrime(num)) {
            largestPrime = Math.max(largestPrime, num);
        }
    }
    
    return largestPrime != -Infinity ? sumDigits(largestPrime) : 0;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given an array of integers.
//     You need to find the largest prime value and return the sum of its digits.
//     Examples:
//     >>> skjkasdkd([0, 3, 2, 1, 3, 5, 7, 4, 5, 5, 5, 2, 181, 32, 4, 32, 3, 2, 32, 324, 4, 3])
//     10
//     >>> skjkasdkd([1, 0, 1, 8, 2, 4597, 2, 1, 3, 40, 1, 2, 1, 2, 4, 2, 5, 1])
//     25
//     >>> skjkasdkd([1, 3, 1, 32, 5107, 34, 83278, 109, 163, 23, 2323, 32, 30, 1, 9, 3])
//     13
//     >>> skjkasdkd([0, 724, 32, 71, 99, 32, 6, 0, 5, 91, 83, 0, 5, 6])
//     11
//     >>> skjkasdkd([0, 81, 12, 3, 1, 21])
//     3
//     >>> skjkasdkd([0, 8, 1, 2, 1, 7])
//     7
