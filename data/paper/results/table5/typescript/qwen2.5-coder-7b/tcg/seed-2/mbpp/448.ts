function cal_sum(n: number): number { 
    let P0 = 3; 
    let P1 = 0; 
    let P2 = 2; 

    // Base Case 
    if (n == 0) 
        return P0; 
    if (n == 1) 
        return P0 + P1; 
    if (n == 2) 
        return P0 + P1 + P2; 

    let sum: number = 0;
    for (let i: number = 3; i <= n; i++) { 
        sum = P0 + P1 + P2; 
        P0 = P1; 
        P1 = P2; 
        P2 = sum; 
    } 
    return sum; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate the sum of perrin numbers.