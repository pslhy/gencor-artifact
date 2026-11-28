
function newman_prime(n: number): number {
    let prime = 2;
    for (let i = 1; i < n; i++) {
        let composite = prime;
        while (true) {
            composite = composite + prime;
            if (isNaN(composite)) {
                continue;
            }
            if (composite == prime) {
                break;
            }
        }
        prime = composite;
    }
    return prime;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.
