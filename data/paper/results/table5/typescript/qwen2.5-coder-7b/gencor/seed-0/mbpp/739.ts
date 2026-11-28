
function find_Index(n: number): number { 
    let k = n - 1; 
    let sum = 1; 
  
    for (let i = 2; i <= n; i++) { 
        sum += i; 
        let val = Math.floor((sum * 10) / k); 
  
        if (val == (10 ** (n - 1)) - 1) 
            return i; 
    } 
  
    return n; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the index of smallest triangular number with n digits. https://www.geeksforgeeks.org/index-of-smallest-triangular-number-with-n-digits/
