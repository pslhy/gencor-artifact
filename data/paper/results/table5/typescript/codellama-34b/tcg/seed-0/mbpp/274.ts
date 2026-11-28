function even_binomial_Coeff_Sum(n: number): number {
    if (n === 1) {
        return 1;
    }
    let sum = 0;
    for (let i = 0; i < n; i += 2) {
        sum += Math.pow(-1, i) * Math.cos(2 * i * Math.PI / n) + Math.pow(-1, i - 1) * Math.cos((2 * i - 1) * Math.PI / n);
    }
    return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a positive integer n and finds the sum of even index binomial coefficients.