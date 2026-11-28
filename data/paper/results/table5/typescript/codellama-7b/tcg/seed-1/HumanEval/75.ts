function is_multiply_prime(a: number): boolean {
    let isPrime = (c: number) :boolean => {
        let i: number;
        for (i=2;i<c;i++) {
            if(c % i == 0) return false;
        }
        return true;
    };
    let primes: number[] = [];
    for (let i=2;i<100;i++) {
        if(isPrime(i)) {
            primes.push(i);
            if (primes.length == 2) break;
        }
    }
    if (primes.length != 2) return false;
    let A = a / primes[0];
    let B = a / primes[1];
    let C = a - (A + B);
    if (C > 0 && isPrime(C)) return true;
    else return false;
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