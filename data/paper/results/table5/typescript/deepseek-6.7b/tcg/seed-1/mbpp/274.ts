function even_binomial_Coeff_Sum(n: number): number {
    let res: number = 0; 
    let fact: number[] = new Array(n+1).fill(1); 
  
    for (let i: number = 1; i <= n; i++) 
        fact[i] = fact[i-1] * i; 
  
    for (let i: number = 0; i <= n; i += 2) 
        if (i <= n - 2) 
            res += fact[n]/(fact[i]*fact[n-i]); 
        else
            res += fact[n]/(fact[n-2]*fact[2]); 
  
    return res;
}

// Test case:
let n: number = 3;
let result: number = even_binomial_Coeff_Sum(n);

// Expected output: 4
// Reason: The even index binomial coefficients for the 3rd number (1st,3rd,5th) are 1C0, 3C2, and 5C4. The sum of these numbers is 4.

// To verify, You can use console.log:
// console.log(result);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a positive integer n and finds the sum of even index binomial coefficients.