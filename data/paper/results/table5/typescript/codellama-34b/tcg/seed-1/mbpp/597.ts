function find_kth(arr1: number[], arr2: number[], k: number): number {
    let left = 0;
    let right = Math.min(arr1.length, arr2.length) - 1;

    while (left <= right) {
        const mid1 = (left + right) >> 1;
        const mid2 = k - mid1 - 1;

        if (mid2 < 0 || mid2 >= arr2.length) {
            break;
        }

        const v1 = arr1[mid1];
        const v2 = arr2[mid2];

        if (v1 == v2) {
            return v1;
        } else if (v1 < v2) {
            left = mid1 + 1;
        } else {
            right = mid1 - 1;
        }
    }

    return null


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find kth element from the given two sorted arrays.