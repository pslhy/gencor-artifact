function prime_fib(n: number): number {
    let fibNums = [2, 3];
    let primeCount = 2;
    let i = 3;
  
    const isPrime = (num: number) : boolean => {
        for(let i2 = 2; i2 * i2 <= num; i2++)
            if(num % i2 === 0) return false;
        return num>1;
    };
  
    const fibGenerator = () : number => {
        if (fibNums[fibNums.length - 1] === undefined) fibNums[fibNums.length - 1] = fibNums[fibNums.length - 2] + fibNums[fibNums.length - 3];
        else fibNums.push(fibNums[fibNums.length - 2] + fibNums[fibNums.length - 1]);
        return fibNums[fibNums.length - 1];
    };
  
    while (primeCount < n) {
        let fibNum = fibGenerator();
        if (isPrime(fibNum)) primeCount++;
    }
  
    return fibNums[n - 1];
}

// Tests
for (let i = 1; i <= 5; i++) {
    let fibPrime = prime_fib(i);
    for (let j = i === 1 ? 1 : prime_fib(i - 1) + 1; j <= fibPrime; j += 2) {
        if (fibPrime % j === 0) {
            throw new Error(`${fibPrime} is prime even number in the sequence, according to definition`);
        }
    }
    if (i !== 1 && i !== 2 && fibPrime % 2 === 0) {
      throw new Error(`${fibPrime} is not the ${i}th Fibonacci number`);
    }
    if (i === 1 && fibPrime !== 2) {
      throw new Error(`2 is not the first Fibonacci number`);
    }
    if (i === 2 && fibPrime !== 3) {
      throw new Error(`3 is not the first Fibonacci number`);
    }
    if (i > 2 && fibPrime % 2 === 0) {
        throw new Error(`${fibPrime} is the ${i}th prime Fibonacci number`);
    }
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