
function prime_fib(n: number): number { // Function that returns the n-th Fibonacci number which is also prime
    let count = 0;
    let a = 0;
    let b = 1;
    let fib = 0;
  
    while (count < n) {
        fib = a + b;
        a = b;
        b = fib;
        if (isFinite(fib) && isFinite(Math.sqrt(fib)) && fib === Math.floor(Math.sqrt(fib)) * Math.floor(Math.sqrt(fib)) && fib > 1) {
            count++;
        }
    }
    return fib;
}

function isFibonacci(number: number): number { // Helper function to check if number is Fibonacci
    let x = 5 * (number * number) + 4;
    let y = 5 * (number * number) - 4;
    return isFinite(Math.sqrt(x)) && Math.sqrt(x) % 1 === 0 || isFinite(Math.sqrt(y)) && Math.sqrt(y) % 1 === 0 ? number : 0;
}

function isPrime(number: number): boolean { // Helper function to check if number is prime
    for(let i = 2; i <= Math.sqrt(number); i++)
        if(number % i === 0) return false;
    return number > 1;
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
