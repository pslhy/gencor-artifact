function get_median(arr1: number[], arr2: number[], n: number): number {
    let i = 0;
    let j = 0;
    let count = 0;
    let m1 = -1;
    let m2 = -1;

    while (i < n && j < n) {
        if (arr1[i] <= arr2[j]) {
            if (count == (n - 1) / 2) {
                m1 = arr1[i];
            }
            if (count == (n + 1) / 2) {
                m2 = arr1[i];
                break;
            }
            i++;
        } else {
            if (count == (n - 1) / 2) {
                m1 = arr2[j];
            }
            if (count == (n + 1) / 2) {
                m2 = arr2[j];
                break;
            }
            j++;
        }
        count++;
    }

    return (m1 + m2) / 2;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.