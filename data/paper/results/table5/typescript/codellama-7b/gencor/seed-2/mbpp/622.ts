
function get_median(arr1: number[], arr2: number[], n: number): number {
    let i = 0;
    let j = 0;
    let k = 0;
    let medianArray: number[] = [];

    while (i < n) {
        if (arr1[i] < arr2[j]) {
            medianArray[k++] = arr1[i++];
        } else {
            medianArray[k++] = arr2[j++];
        }
    }

    if (n % 2 === 0) {
        return (medianArray[n / 2 - 1] + medianArray[n / 2]) / 2;
    } else {
        return medianArray[n / 2];
    }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.
