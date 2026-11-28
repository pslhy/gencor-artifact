function get_median(arr1: number[], arr2: number[], n: number): number {
    let i: number;
    let j: number;

    let idx1: number = 0;
    let idx2: number = 0;

    for (i = 0; i < n; i++) {
        if (arr1[idx1] <= arr2[idx2]) {
            idx1++;
        } else {
            idx2++;
        }
    }

    if ((arr1[idx1] + arr2[idx2]) % 2 == 0) {
        return (Math.max(arr1[idx1-1], arr2[idx2-1]) + Math.min(arr1[idx1], arr2[idx2])) / 2;
    } else {
        return Math.max(arr1[idx1-1], arr2[idx2-1]);
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.