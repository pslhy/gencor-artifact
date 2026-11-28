function get_median(arr1: number[], arr2: number[], n: number): number {
    let arr = [...arr1, ...arr2].sort((a, b) => a - b);

    if (n % 2 != 0)
        return arr[Math.floor(n / 2)];

    return (arr[(n - 1) / 2] + arr[n / 2]) / 2;
}

function findMedian(arr1: number[], arr2: number[]) : number {
    let n = arr1.length;

    if (n <= 0)
        return -1;

    if (n == 1)
        return (arr1[0]+arr2[0])/2;

    if (n == 2)
        return get_median(arr1, arr2, n);

    let m1 = findMedian(arr1, arr2);
    let m2 = findMedian(arr2, arr1);

    return (m1 + m2) / 2;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.