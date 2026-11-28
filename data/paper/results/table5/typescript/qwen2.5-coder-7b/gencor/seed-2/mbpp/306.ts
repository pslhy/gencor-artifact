
function max_sum_increasing_subseq(a: number[], n: number, index: number, k: number): number { 
    let asc = [a[index]]; 
    let num = 0; 
  
    for (let i = index + 1; i < k; i++) 
        if (a[index] < a[i] && a[i] > num) { 
            asc.push(a[i]); 
            num = a[i]; 
        } 
  
    let sum = asc.reduce((acc: number, curr: number) => acc + curr, 0); 
  
    return sum; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum of increasing subsequence from prefix until ith index and also including a given kth element which is after i, i.e., k > i .
