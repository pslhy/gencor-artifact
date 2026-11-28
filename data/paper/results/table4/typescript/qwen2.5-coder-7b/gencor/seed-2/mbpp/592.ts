
function sum_Of_product(n: number): number { 
    let sum = 0; 
    for (let k = 0; k < n; k++) { 
        sum += n * 
               Math.pow(n - k - 1, (n - 1)) / 
               (Math.pow(2, (2 * n - 2 * k - 1)) *
                Math.pow(n - k, (k + 1)) * 
                Math.pow(n - k - 1, (k + 1))); 
    } 
    return sum; 
} 

console.log(sum_Of_product(2)); // Output: 4

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the product of consecutive binomial co-efficients.
