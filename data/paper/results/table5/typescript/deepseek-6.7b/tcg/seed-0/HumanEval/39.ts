function prime_fib(n: number): number {
    let num1 = 0;
    let num2 = 1;
    let current = 0;
    let count = 0;
  
    while (count < n) {
        current = num1 + num2;
        num1 = num2;
        num2 = current;

        if (isFinite(current)) {
            count++;
        }
    }

    return current;
}

function isPrime(num: number): boolean {
    if (num < 2) return false;

    const sqrt = Math.sqrt(num);

    for(let i = 2; i <= sqrt; i++) {
        if (num % i === 0) return false;
    }

    return true;
}

function isFinitie(num: number): boolean {
    let i = 2;
    let sqrt = Math.sqrt(num);

    while (i <= sqrt) {
        if (num % i === 0) return false;
        i++;
    }

    return true;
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