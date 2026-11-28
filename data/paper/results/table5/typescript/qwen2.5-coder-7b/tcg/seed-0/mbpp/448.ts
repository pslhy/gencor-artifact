function cal_sum(n: number): number { 
    let f1 = 3; 
    let f2 = 0; 
    let f3 = 2; 
    let f4 = 5; 
    let sum = 5; 
    if (n <= 1) return 0;
    if (n <= 4) return n;
    for (let i = 5; i < n; i++) {
        f4 = f1 + f2; 
        sum += f4; 
        f1 = f2; 
        f2 = f3; 
        f3 = f4; 
    } 
    return sum; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate the sum of perrin numbers.