function find_kth(arr1: number[], arr2: number[], k: number): number {
    let i = 0;
    let j = 0;
    while (i < arr1.length && j < arr2.length && k > 0) {
        if (arr1[i] < arr2[j]) {
            k--;
            i++;
        } else {
            k--;
            j++;
        }
    }
    if (k == 0) {
        return Math.min(arr1[i], arr2[j]);
    } else {
        throw new Error("Invalid k " + k);
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find kth element from the given two sorted arrays.