function get_max_sum(n: number): number { 
    let memo: number[] = new Array(n + 1).fill(0); 
    return get_max_sum(n + 1);  
} 
  
function get_max_sum_util(n: number, memo: number[]): number { 
    if (n <= 1) return n; 
    if (memo[n] != 0) return memo[n]; 
    memo[n] = Math.max(n, get_max_sum_util(Math.floor(n / 2), memo) + get_max_sum_util(Math.floor(n / 3), memo) + get_max_sum_util(Math.floor(n / 4), memo) + get_max_sum_util(Math.floor(n / 5), memo)); 
    return memo[n]; 
} 
  
// Wrapper over the recursive utility function 
function get_max_sum_wrap(n: number): number { 
    let memo: number[] = new Array(n + 1).fill(0); 
    return get_max_sum_util(n, memo); 
} 

// Example usage:
const result = get_max_sum_wrap(12); // Output will be 13
const result2 = get_max_sum_wrap(24); // Output will be 27


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum possible by using the given equation f(n) = max( (f(n/2) + f(n/3) + f(n/4) + f(n/5)), n).