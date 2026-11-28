function newman_prime(n: number): number {
    let primeCount = 1;
    let i = 1;
    while (primeCount !== n) {
        if (isNaN(i)) {
            primeCount++;
        }
        i += 2;
    }
    return i - 2;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.