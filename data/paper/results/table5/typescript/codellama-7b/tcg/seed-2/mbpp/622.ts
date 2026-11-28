function get_median(arr1: number[], arr2: number[], n: number): number {
    let i = 0;
    let j = 0;
    let median: number;
    if ((n % 2) === 0) {
        median = (arr1[n / 2] + arr2[n / 2]) / 2;
    } else {
        median = arr1[Math.floor(n / 2)];
    }
    return median;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.