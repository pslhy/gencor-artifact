function sumofFactors(n: number): number { 
    let result = 1; 
    for (let i = 2; i <= Math.sqrt(n); i++) { 
        let count = 0; 
        let currentSum = 1; 
        let currentTerm = 1; 
        while (n % i === 0) { 
            count++; 
            n /= i; 
            currentTerm *= i; 
            currentSum += currentTerm; 
        } 
        result *= currentSum; 
    } 
    if (n >= 2) { 
        result *= (1 + n); 
    } 
    return result; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of even factors of a number.