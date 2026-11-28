function newman_prime(n: number): number {
    function isPrime(num: number): boolean {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;
        for (let i = 5; i * i <= num; i += 6) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
        }
        return true;
    }

    function newmanShanksWilliams(nth: number): number {
        let a = 1;
        let b = 1;
        for (let i = 1; i <= nth; i++) {
            [a, b] = [b, 2 * b * b - a + i];
        }
        return b;
    }

    let count = 0;
    let i = 1;
    while (true) {
        let num = newmanShanksWilliams(i);
        if (isPrime(num)) {
            count++;
            if (count === n) {
                return num;
            }
        }
        i++;
    }
    throw new Error("No prime found");
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.