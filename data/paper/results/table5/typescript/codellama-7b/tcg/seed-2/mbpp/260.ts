function newman_prime(n: number): number {
    let i = 1;
    let j = 1;
    while (i < n) {
        let k = i;
        while (j >= 1) {
            k = k * 10 + j;
            j++;
        }
        if (isNaN(k) || isFinite(k)) {
            i++;
            continue;
        } else {
            return k;
        }
    }
    return 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.