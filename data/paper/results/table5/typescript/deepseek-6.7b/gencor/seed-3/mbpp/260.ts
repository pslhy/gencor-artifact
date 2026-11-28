
function newman_prime(n: number): number {
    let primes = [2, 3];
    let check = (num: number): boolean => {
        let sqrtNum = Math.sqrt(num);
        for (let i = 0; primes[i] <= sqrtNum; i++) {
            if (num % primes[i] === 0) return false;
        }
        return true;
    }
    let findPrime = (size: number): void => {
        let next = primes[size - 1] + 2;
        while (true) {
            if (check(next)) primes.push(next);
            if (primes.length === size) return;
            next += 2;
        }
    }
    if (n < 1) return primes[n + 1];
    while (primes.length <= n) {
        findPrime(primes.length + 1);
    }
    return primes[n - 1];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.
