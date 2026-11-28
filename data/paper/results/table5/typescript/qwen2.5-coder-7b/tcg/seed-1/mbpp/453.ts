function sumofFactors(n: number): number { 
    let result: number = 1; 
    for (let i = 2; i <= n; i++) {
        let sum = 1; 
        let term = 1; 
        while (i % i == 0) { 
            i /= i; 
            term = term * i + 1; 
            sum *= term; 
        } 
        result *= sum; 
    } 
    return result - n; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of even factors of a number.