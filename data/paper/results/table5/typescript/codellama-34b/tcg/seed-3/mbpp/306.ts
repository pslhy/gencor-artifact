function max_sum_increasing_subseq(a: number[], n: number, index: number, k: number): number {
    if(index >= n) return 0

    let max_ending_here = a[index]
    let max_including_k = a[index]

    for(let i = index + 1; i < n; i++){
        if(a[i] > a[index]){
            max_including_k = Math.max(max_including_k, a[i])
            if(i == k){
                break
            }
        }
    }

    return Math.max(max_ending_here, max_including_k)
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum of increasing subsequence from prefix until ith index and also including a given kth element which is after i, i.e., k > i .