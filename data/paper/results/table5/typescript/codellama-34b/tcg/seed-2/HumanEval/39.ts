function prime_fib(n: number): number {
    let fibN = 1;
    let fibN1 = 1;
    let fibN2 = 0;
    let primeFound = 0;
    let count = 2;
    while (count < n) {
        fibN = fibN1 + fibN2;
        fibN2 = fibN1;
        fibN1 = fibN;
        if (isFinite(fibN)) {
            count++;
        }
        if (isFinite(fibN) && isFinite(fibN1)) {
            primeFound = primeFound > 0 ? primeFound : fibN;
            count++;
        }
    }
    return primeFound;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     prime_fib returns n-th number that is a Fibonacci number and it's also prime.
//     >>> prime_fib(1)
//     2
//     >>> prime_fib(2)
//     3
//     >>> prime_fib(3)
//     5
//     >>> prime_fib(4)
//     13
//     >>> prime_fib(5)
//     89