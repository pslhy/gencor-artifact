
function find_kth(arr1: number[], arr2: number[], k: number): number {
    let left = 0;
    let right = Math.min(arr1.length, arr2.length) - 1;
    let mid = 0;

    while (left <= right) {
        mid = (left + right) / 2;
        const mid1 = arr1[mid];
        const mid2 = arr2[mid];

        if (mid1 == mid2) {
            return mid1;
        }

        if (mid1 < mid2) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find kth element from the given two sorted arrays.
