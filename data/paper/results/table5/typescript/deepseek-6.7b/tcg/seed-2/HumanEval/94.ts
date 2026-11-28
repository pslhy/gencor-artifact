function skjkasdkd(lst: number[]): number {
    function sumDigits(n: number): number {
        return n.toString().split('').reduce((sum: number, d: string) => sum + parseInt(d), 0);
    }

    function isPrime(n: number): boolean {
        if(n <= 1) return false;
        if(n <= 3) return true;
        if(n % 2 === 0 || n % 3 === 0) return false;
        for(let i = 5; i * i <= n; i += 6)
            if(n % i === 0 || n % (i + 2) === 0)
                return false;
        return true;
    }

    let prime = -1;
    for(let i = 0; i < lst.length; ++i)
        if(isPrime(lst[i])) prime = Math.max(prime, lst[i]);
    return prime === -1 ? prime : sumDigits(prime);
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