function max_product(arr: number[]): number {
    let n = arr.length;
    let min_product = 1;
    let max_product_so_far = 1;

    arr.sort((a, b) => a - b);

    for (let i = 0; i < n; i++) {
        max_product_so_far *= arr[i];
        min_product *= arr[n - i - 1];
    }

    return Math.max(max_product_so_far, min_product);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum product formed by multiplying numbers of an increasing subsequence of that array.